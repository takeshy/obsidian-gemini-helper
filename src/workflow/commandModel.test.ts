import { beforeEach, expect, it, vi } from "vitest";
import { App } from "obsidian";
import { DEFAULT_SETTINGS } from "../types";
import type { GeminiHelperPlugin } from "../plugin";
import { getPluginWorkflowSpecification, handleGetWorkflowSpec, WORKFLOW_SPECIFICATION } from "./workflowSpec";
import { handleCommandNode } from "./handlers/command";

const client = vi.hoisted(() => ({
  setModel: vi.fn(),
  chatWithToolsStream: vi.fn(() => []),
  generateImageStream: vi.fn(() => []),
}));
vi.mock("../core/gemini", () => ({ getGeminiClient: () => client }));
beforeEach(() => vi.clearAllMocks());

it.each([
  ["paid", "gemini-3-pro-image", "gemini-nano-banana-3", true],
  ["paid", "gemini-3.1-flash-image", "gemini-nano-banana-3", true],
  ["paid", "gemini-3.1-pro-preview-customtools", "gemini-4-neon", false],
  ["paid", "gemini-4-argon", "gemini-4-carbon", false],
  ["free", "gemini-4-hydrogen", "gemini-helium", false],
  ["free", "gemini-4-argon", "gemini-helium", false],
  ["free", "gemma-4-26b-a4b-it", "gemma-4-26b-a4b-it", false],
] as const)("executes a saved %s command for %s using %s", async (apiPlan, model, replacement, image) => {
  const plugin = { settings: { ...DEFAULT_SETTINGS, apiPlan, googleApiKey: "test" } } as unknown as GeminiHelperPlugin;
  const result = await handleCommandNode({
    id: "a", canvasNodeId: "a", type: "command",
    properties: { model, prompt: "Test", ragSetting: "__none__", vaultTools: "none" },
  }, { variables: new Map(), logs: [] }, new App(), plugin);
  expect(client.setModel).toHaveBeenCalledWith(replacement);
  expect(result.usedModel).toBe(replacement);
  expect(client.chatWithToolsStream).toHaveBeenCalledTimes(image ? 0 : 1);
  expect(client.generateImageStream).toHaveBeenCalledTimes(image ? 1 : 0);
  if (image) expect(client.generateImageStream.mock.calls[0]).toContain(replacement);
});

it("uses the current image model in generated workflows and file-save help", () => {
  const plugin = {
    settings: { ...DEFAULT_SETTINGS, apiPlan: "paid", googleApiKey: "test" },
    workspaceState: { ragSettings: {} },
  } as GeminiHelperPlugin;
  for (const spec of [WORKFLOW_SPECIFICATION, getPluginWorkflowSpecification(plugin),
    handleGetWorkflowSpec({ nodeTypes: ["file-save"] }, plugin).result]) {
    expect(spec).toContain("model: gemini-nano-banana-3");
    expect(spec).not.toContain("gemini-3-pro-image");
  }
});
