import { expect, it, vi } from "vitest";
import type { App } from "obsidian";
import { DEFAULT_SETTINGS } from "../types";
import { EventEmitter } from "../utils/EventEmitter";
import { WorkspaceStateManager } from "./workspaceStateManager";

it("migrates the workspace model and keeps existing preferences for its replacement", async () => {
  const adapter = {
    exists: async () => true,
    read: async () => JSON.stringify({
      selectedModel: "gemini-4-argon",
      reasoningEffortByModel: {
        "gemini-4-argon": "high",
        "gemini-4-carbon": "low",
        "gemini-4-hydrogen": "xhigh",
        "gemini-3.1-pro-preview-customtools": "medium",
      },
    }),
    write: vi.fn(),
  };
  const manager = new WorkspaceStateManager(
    { vault: { adapter } } as unknown as App, () => ({ ...DEFAULT_SETTINGS, apiPlan: "paid" }),
    vi.fn(), new EventEmitter(), vi.fn(),
  );
  await manager.loadWorkspaceState();
  expect(manager.getSelectedModel()).toBe("gemini-4-carbon");
  await manager.saveWorkspaceState();
  expect(JSON.parse(adapter.write.mock.calls[0][1])).toMatchObject({ selectedModel: "gemini-4-carbon" });
  expect(manager.workspaceState.reasoningEffortByModel).toEqual({
    "gemini-4-carbon": "low",
    "gemini-helium": "xhigh",
    "gemini-4-neon": "medium",
  });
});
