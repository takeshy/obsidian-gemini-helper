import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runChatTurn, type ChatTurnUi } from "obsidian-llm-hub-common/chat";
import type { Message } from "src/types";
import { LiveAgentTurn } from "./liveAgentTurn";
import { LiveChatHistory } from "./liveChatHistory";
import { LiveToolDispatcher, liveToolDefinitions } from "src/core/live/live-tool-definitions";
import { geminiLiveSetup } from "src/core/live/gemini-live-config";

beforeEach(() => { vi.stubGlobal("window", globalThis); vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

const spoken: Message = { role: "user", content: "Run the workflow", timestamp: 1 };
const answer: Message = { role: "assistant", content: "Created a note", timestamp: 2, toolsUsed: ["create_note"] };

function fixture() {
  const save = vi.fn().mockResolvedValue(undefined);
  const history = new LiveChatHistory([], save, vi.fn());
  history.update([spoken]);
  const controller = new AbortController();
  const agent = new LiveAgentTurn(history, { signal: controller.signal, showWorkflowProgress: false }, () => true);
  const ui: ChatTurnUi = {
    messages: [], abortControllerRef: { current: null }, describeError: String,
    setMessages: vi.fn(), setIsLoading: vi.fn(), setStreamingContent: vi.fn(),
    setStreamingThinking: vi.fn(), setStreamingMcpImages: vi.fn(),
    createStreamSession: () => ({
      isActive: () => true, cleanup: vi.fn(), myChatId: "chat", mySessionId: 1,
      saveResult: vi.fn(() => { throw new Error("Live owns the save queue"); }),
    }),
  };
  const run = (work: (signal: AbortSignal) => Promise<Message>) => runChatTurn(agent.bind(ui), {
    prepare: async () => ({ userMessage: spoken, context: {}, trace: { enabled: false, name: "live", input: "" } }),
    run: turn => work(turn.abortController.signal),
  });
  return { agent, controller, history, run, save, ui };
}

describe("Live chat delegation", () => {
  it("offers only the agent and denies stale direct tool calls", async () => {
    const access = { linkChat: true, fileAccess: true, writeAccess: true, ragEnabled: true, webSearch: "google" as const };
    expect(liveToolDefinitions(access).map(tool => tool.name)).toEqual(["run_agent"]);
    expect(liveToolDefinitions({ fileAccess: true }).some(tool => tool.name === "run_agent")).toBe(false);
    const setup = geminiLiveSetup({ ...access, model: "gemini-4-live", voice: "Kore", language: "en", instructions: "" });
    expect(JSON.stringify(setup)).toContain("run_agent");
    expect(JSON.stringify(setup)).not.toContain("googleSearch");
    const execute = vi.fn();
    const dispatcher = new LiveToolDispatcher(access, execute);
    expect(await dispatcher.run({ id: "1", name: "read_note", args: {} })).toHaveProperty("error");
    expect(execute).not.toHaveBeenCalled();
  });

  it("keeps the rich reply between the corrected transcript and the spoken summary", async () => {
    const { agent, history, run, save, ui } = fixture();
    expect(agent.messages).toEqual([]);
    await run(async () => answer);
    expect(agent.result()).toEqual({ result: answer.content, truncated: false });
    expect(ui.setMessages).toHaveBeenCalledExactlyOnceWith([spoken, answer]);
    const corrected = { ...spoken, content: "Run the workflow please" };
    const summary = { ...answer, content: "Done" };
    history.update([corrected, summary]);
    const followUp = { ...spoken, content: "Where?" };
    history.update([corrected, summary, followUp]);
    const next = new LiveAgentTurn(history, { signal: new AbortController().signal, showWorkflowProgress: true }, () => true);
    expect(next.messages).toEqual([corrected, answer, summary]);
    await history.finish([corrected, summary, followUp]);
    expect(save).toHaveBeenCalledExactlyOnceWith([corrected, answer, summary, followUp]);
    agent.dispose();
  });

  it("does not duplicate an acknowledged request and keeps the full answer in chat", async () => {
    const { agent, history, run } = fixture();
    const acknowledgment = { ...answer, content: "Checking" };
    history.update([spoken, acknowledgment]);
    const long = { ...answer, content: "a".repeat(17000) };
    await run(async () => long);
    expect(agent.result()).toEqual({ result: "a".repeat(16000), truncated: true });
    expect(history.messages).toEqual([spoken, acknowledgment, long]);
    agent.dispose();
  });

  it("aborts the chat controller and ignores late replies after stop", async () => {
    const { agent, controller, history, run } = fixture();
    await run(async signal => {
      controller.abort();
      expect(signal.aborted).toBe(true);
      return answer;
    });
    expect(history.messages).toEqual([spoken]);
    expect(() => agent.result()).toThrow();
    agent.dispose();
  });

  it("returns provider failures as errors instead of successful results", async () => {
    const { agent, run } = fixture();
    await run(async () => { throw new Error("Provider unavailable"); });
    expect(agent.result()).toEqual({ error: "Error: Provider unavailable" });
    agent.dispose();
  });
});
