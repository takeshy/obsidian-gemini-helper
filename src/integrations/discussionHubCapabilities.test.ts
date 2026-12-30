import { expect, it, vi } from "vitest";
import type { DecisionCapabilities } from "obsidian-llm-hub-common/core";
import { registerDiscussionHubIntegration } from "./discussionHubCapabilities";

const send = vi.hoisted(() => vi.fn<typeof fetch>());
vi.mock("src/core/gemini", () => ({ GeminiClient: vi.fn() }));
vi.mock("src/types", () => ({ getAvailableModels: () => [] }));
vi.mock("obsidian-llm-hub-common/core", async importOriginal => ({
  ...await importOriginal<typeof import("obsidian-llm-hub-common/core")>(), geminiCorsFetch: send,
}));

it("publishes decisions independently of chat, rechecks credentials and unregisters on unload", async () => {
  const cleanup: (() => void)[] = [];
  const trigger = vi.fn();
  const settings = { googleApiKey: "google-key" };
  const settingsEmitter = { on: vi.fn(), off: vi.fn() };
  const plugin = {
    manifest: { id: "gemini-helper", name: "Host" }, settings, settingsEmitter,
    app: { workspace: { on: vi.fn(), trigger } }, registerEvent: vi.fn(),
    register: (fn: () => void) => cleanup.push(fn),
  };
  registerDiscussionHubIntegration(plugin as unknown as Parameters<typeof registerDiscussionHubIntegration>[0]);
  const api = trigger.mock.calls[0][1] as DecisionCapabilities;
  const models = await api.listDecisionModels();
  expect(models.map(m => m.id)).toEqual(["gemini-decision-2"]);
  expect(JSON.stringify(models)).not.toContain("-key");
  expect(send).not.toHaveBeenCalled();
  const request = {
    modelId: models[0].id, input: "Tea",
    questions: { q: { type: "choice" as const, instructions: "Category", criteria: { food: "Food", other: "Other" } } },
  };
  send.mockResolvedValueOnce(new Response(JSON.stringify({ answers: { q: { type: "choice", choice: "food", confidence: 0.8 } } })));
  expect(await api.requestDecisions(request)).toEqual({ answers: { q: { type: "choice", choice: "food", confidence: 0.8 } } });
  expect(new Headers(send.mock.calls[0][1]?.headers).get("x-goog-api-key")).toBe("google-key");
  settings.googleApiKey = "";
  settingsEmitter.on.mock.calls.find(([event]) => event === "settings-updated")![1]();
  expect(trigger).toHaveBeenLastCalledWith("discussion-hub:register-integration", api);
  await expect(api.requestDecisions(request)).rejects.toThrow("unavailable");
  expect(send).toHaveBeenCalledOnce();
  for (const fn of cleanup) fn();
  expect(await api.listDecisionModels()).toEqual([]);
  expect(trigger).toHaveBeenLastCalledWith("discussion-hub:unregister-integration", { id: plugin.manifest.id, integration: api });
});
