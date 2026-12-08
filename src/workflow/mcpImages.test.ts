import { afterEach, expect, it, vi } from "vitest";
import { App } from "obsidian";
import { McpHttpClient } from "obsidian-llm-hub-common/mcp";
import { runWorkflowMcpNode, type ExecutionContext } from "obsidian-llm-hub-common/workflow";
import { buildGeminiMessageParts } from "obsidian-llm-hub-common/core";
import { DEFAULT_SETTINGS, type Message } from "../types";
import type { GeminiHelperPlugin } from "../plugin";
import { handleCommandNode } from "./handlers/command";

const stream = vi.hoisted(() => vi.fn(function* (..._args: unknown[]) {
  yield { type: "text", content: "Photo description" };
}));
vi.mock("../core/gemini", () => ({ getGeminiClient: () => ({ setModel: vi.fn(), chatWithToolsStream: stream }) }));
afterEach(() => vi.restoreAllMocks());

it("sends the MCP image with the command prompt and saves the resulting description", async () => {
  vi.spyOn(McpHttpClient.prototype, "callToolRaw").mockResolvedValue({
    content: [{ type: "image", data: "QUJD", mimeType: "image/png" }],
  });
  const context: ExecutionContext = { variables: new Map(), logs: [] };
  await runWorkflowMcpNode({ node: {
    id: "read", canvasNodeId: "read", type: "mcp",
    properties: { url: "https://example.test/mcp", tool: "read_photo", saveImageTo: "photo" },
  }, context });
  const plugin = { settings: { ...DEFAULT_SETTINGS, googleApiKey: "test" } } as unknown as GeminiHelperPlugin;
  await handleCommandNode({
    id: "describe", canvasNodeId: "describe", type: "command",
    properties: { prompt: "Describe the photo", attachments: "photo", saveTo: "description",
      model: "gemini-3.8-flash", ragSetting: "__none__", vaultTools: "none", enableTools: "false" },
  }, context, new App(), plugin);
  const messages = stream.mock.calls[0][0] as Message[];
  expect(messages[0].content).toBe("Describe the photo");
  expect(buildGeminiMessageParts(messages[0])).toContainEqual({ inlineData: { mimeType: "image/png", data: "QUJD" } });
  expect(context.variables.get("description")).toBe("Photo description");
});
