import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_SETTINGS, type Message, type ToolDefinition } from "../types";
import { restrictChatToolCalls, routeChatCapabilities } from "./chatRouting";
import { geminiCorsFetch } from "obsidian-llm-hub-common/core";
import { builtinFolderPath, getBuiltinSkillMetadata } from "./builtinSkills";

vi.mock("obsidian-llm-hub-common/core", async original => ({ ...await original<object>(), geminiCorsFetch: vi.fn() }));

const request = vi.mocked(geminiCorsFetch);
const settings = { ...DEFAULT_SETTINGS, chatRoutingEnabled: true, googleApiKey: "test-key" };
const tool: ToolDefinition = { name: "read_note", description: "Read a vault note", parameters: { type: "object", properties: {} } };
const skill = {
  name: "summarize", description: "Summarize a meeting", folderPath: "skills/meeting",
  skillFilePath: "skills/meeting/SKILL.md", workflows: [], scripts: [],
};
const server = { name: "Calendar", enabled: true, toolHints: ["list_events"], headers: { Authorization: "private-token" } };
const ragTool = { ...tool, name: "file_search", description: "Search the selected RAG index" };
const jsTool = { ...tool, name: "execute_javascript" };
const workflowTool = { ...tool, name: "get_workflow_spec" };
const manualTools = [tool, ragTool];
const pinnedServer = { ...server, name: "Notes" };
const candidates = { okfBundleIds: [], tools: [...manualTools, jsTool, workflowTool], skills: [skill], servers: [pinnedServer], webSearch: true };
const message: Message = {
  role: "user", timestamp: 1, content: "Do that for the next meeting",
  llmContent: "private-expanded-note",
  attachments: [{ name: "memo.pdf", type: "pdf", mimeType: "application/pdf", data: "private-bytes" }],
};
const extraSkill = { ...skill, name: "agenda", folderPath: "skills/other" };
const emptyCatalog = { availableSkills: [], availableServers: [], availableOkfBundleIds: [] };
const context = { ...emptyCatalog, availableSkills: [skill, extraSkill], availableServers: [pinnedServer, { ...server, enabled: false }], loadOkfIndexes: vi.fn<() => Promise<{ id: string; name: string; description: string }[]>>(), history: [{ ...message, content: "Summarize the next calendar event" }], message, signal: new AbortController().signal };

function respondWith(selected: string[]) {
  request.mockImplementation(async (_url, options) => {
    const { questions } = JSON.parse(String(options?.body));
    const answers = Object.fromEntries(Object.keys(questions).map(id => [
      id, { type: "choice", choice: String(selected.includes(id)) },
    ]));
    return Response.json({ answers });
  });
}

beforeEach(() => {
  vi.restoreAllMocks();
  request.mockReset();
});

describe("per-message chat routing", () => {
  it.each([true, false])("honors the chat's web, Vault and RAG settings without a decision request (enabled=%s)", async (enabled) => {
    const manual = { okfBundleIds: [], tools: enabled ? manualTools : [], skills: [], servers: [], webSearch: enabled };
    expect(await routeChatCapabilities(manual, { ...context, ...emptyCatalog }, settings)).toMatchObject(manual);
    expect(request).not.toHaveBeenCalled();
  });

  it("selects individual OKF indexes, including a root bundle, and skips index reads when disabled", async () => {
    const enabled = { ...candidates, okfBundleIds: ["recipes"] };
    const loadOkfIndexes = vi.fn().mockResolvedValue([
      { id: "", name: "Travel", description: "Station maps" },
    ]);
    const turn = { ...context, availableOkfBundleIds: ["", "recipes"], loadOkfIndexes };
    expect((await routeChatCapabilities(enabled, turn, { ...settings, chatRoutingEnabled: false })).okfBundleIds).toEqual(["recipes"]);
    expect(loadOkfIndexes).not.toHaveBeenCalled();
    respondWith(["okf_0"]);
    expect((await routeChatCapabilities(enabled, turn, settings)).okfBundleIds).toEqual(["recipes", ""]);
    expect(loadOkfIndexes).toHaveBeenCalledWith([""]);
    expect(String(request.mock.calls[0][1]?.body)).toContain("Station maps");
    respondWith([]);
    expect((await routeChatCapabilities(enabled, turn, settings)).okfBundleIds).toEqual(["recipes"]);
    loadOkfIndexes.mockRejectedValueOnce(new Error("unavailable"));
    expect((await routeChatCapabilities(enabled, turn, settings)).okfBundleIds).toEqual(enabled.okfBundleIds);
  });

  it("requests one decision batch and keeps exactly the selected tools, skills and servers", async () => {
    respondWith(["tool_2", "skill_0", "server_0"]);
    expect(await routeChatCapabilities(candidates, context, settings)).toEqual({
      routed: true, okfBundleIds: [], tools: [...manualTools, jsTool], skills: [skill, extraSkill], servers: [pinnedServer, server], webSearch: true,
    });
    expect(request).toHaveBeenCalledOnce();
    const body = String(request.mock.calls[0][1]?.body);
    const payload = JSON.parse(body);
    expect(payload.model).toBe("gemini-decision-2");
    const input = JSON.parse(payload.input[0].text);
    expect(Object.keys(payload.questions)).toEqual(["tool_2", "tool_3", "skill_0", "server_0"]);
    expect(input.candidates.map(({ name }: { name: string }) => name)).toEqual(["execute_javascript", "get_workflow_spec", "agenda", "Calendar"]);
    expect(input.latestMessage).toBe(message.content);
    expect(input.recentConversation).toEqual([{ role: "user", content: context.history[0].content }]);
    expect(input.attachments).toEqual([{ name: "memo.pdf", type: "pdf" }]);
    expect(input.candidates).toContainEqual(expect.objectContaining({ name: "Calendar", description: "list_events" }));
    for (const secret of ["private-token", "private-expanded-note", "private-bytes"]) expect(body).not.toContain(secret);
  });

  it("keeps manual selections and explicitly invoked skills when every decision is false", async () => {
    respondWith([]);
    const routed = await routeChatCapabilities(candidates, context, settings);
    expect(routed).toEqual({ ...candidates, routed: true, tools: manualTools });
    expect(context.availableServers[1].enabled).toBe(false);
  });

  it("offers the first-skill authoring guide and retains its permitted read and create tools", async () => {
    const create = { ...tool, name: "create_note" };
    const emptyChat = { ...candidates, skills: [], tools: [tool, create, { ...tool, name: "propose_delete" }] };
    const creator = getBuiltinSkillMetadata().find(s => s.folderPath === builtinFolderPath("skill-creator"))!;
    const creatorContext = { ...context, availableSkills: [creator] };
    respondWith(["skill_0"]);
    const routed = await routeChatCapabilities(emptyChat, {
      ...creatorContext, history: [], message: { ...message, content: "今後は日本語で結論から答えるスキルを作成して" },
    }, settings);
    expect(routed.skills.map(s => s.folderPath)).toEqual([builtinFolderPath("skill-creator")]);
    expect(routed.tools).toEqual(emptyChat.tools);
    expect(emptyChat.skills).toEqual([]);

    respondWith([]);
    expect((await routeChatCapabilities(emptyChat, creatorContext, settings)).skills).toEqual([]);
    request.mockResolvedValueOnce(new Response("", { status: 503 }));
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect((await routeChatCapabilities(emptyChat, creatorContext, settings)).skills).toEqual([]);
  });

  it("preserves Vault permissions for an explicit creator and leaves a same-named user skill independent", async () => {
    const creator = getBuiltinSkillMetadata().find(s => s.folderPath === builtinFolderPath("skill-creator"))!;
    respondWith([]);
    for (const allowed of [[], [tool]]) {
      const routed = await routeChatCapabilities({ ...candidates, tools: allowed, skills: [creator] },
        { ...context, availableSkills: [creator] }, settings);
      expect(routed.tools).toEqual(allowed);
      expect(routed.skills).toEqual([creator]);
    }
    const custom = { ...skill, name: "skill-creator" };
    respondWith(["skill_0"]);
    const selected = await routeChatCapabilities({ ...candidates, tools: [tool, { ...tool, name: "create_note" }], skills: [custom] },
      { ...context, availableSkills: [custom] }, settings);
    expect(selected.skills).toEqual([custom]);
  });

  it("skips the decision when disabled, unconfigured, or there are no candidates", async () => {
    for (const config of [{ ...settings, chatRoutingEnabled: false }, { ...settings, googleApiKey: "" }]) {
      expect(await routeChatCapabilities(candidates, context, config)).toEqual({ ...candidates, routed: false });
    }
    const none = { okfBundleIds: [], tools: [], skills: [], servers: [], webSearch: false };
    expect(await routeChatCapabilities(none, { ...context, ...emptyCatalog }, settings)).toEqual({ ...none, routed: true });
    expect(request).not.toHaveBeenCalled();
  });

  it("falls back to the enabled selection on service failure or an incomplete response", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    request.mockResolvedValueOnce(new Response("", { status: 503 })).mockResolvedValueOnce(Response.json({ answers: {} }));
    for (let i = 0; i < 2; i++) expect(await routeChatCapabilities(candidates, context, settings)).toEqual({ ...candidates, routed: false });
  });

  it("stops on cancellation during the decision", async () => {
    const controller = new AbortController();
    request.mockImplementation(() => new Promise(() => {}));
    const result = routeChatCapabilities(candidates, { ...context, signal: controller.signal }, settings);
    controller.abort();
    await expect(result).rejects.toThrow();
  });

  it("refuses an unadvertised tool even when the provider attempts to call it", async () => {
    const execute = vi.fn().mockResolvedValue({ result: "ok" });
    const dispatch = restrictChatToolCalls([tool], execute);
    expect(await dispatch("create_note", {})).toHaveProperty("error");
    expect(execute).not.toHaveBeenCalled();
    await dispatch("read_note", { activeNote: true });
    expect(execute).toHaveBeenCalledWith("read_note", { activeNote: true });
  });
});
