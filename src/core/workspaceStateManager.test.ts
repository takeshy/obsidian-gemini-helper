import { expect, it, vi } from "vitest";
import type { App } from "obsidian";
import { DEFAULT_SETTINGS, getChatVaultMode } from "../types";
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

it.each(["none", "readOnly", "noSearch", "all"] as const)("restores the manual Vault mode %s after a model change and reload", async mode => {
  let content = "{}";
  const adapter = {
    exists: async () => true,
    read: async () => content,
    write: async (_path: string, data: string) => { content = data; },
  };
  const create = () => new WorkspaceStateManager(
    { vault: { adapter } } as unknown as App, () => DEFAULT_SETTINGS, vi.fn(), new EventEmitter(), vi.fn(),
  );
  const manager = create();
  await manager.loadWorkspaceState();
  expect(manager.workspaceState.vaultToolMode).toBe("all");
  const modelSave = manager.selectModel("gemini-3.8-flash");
  manager.workspaceState.vaultToolMode = mode;
  await Promise.all([modelSave, manager.saveWorkspaceState()]);
  const reopened = create();
  await reopened.loadWorkspaceState();
  expect(reopened.workspaceState.vaultToolMode).toBe(mode);
});

it("applies slash overrides only to supported models for that turn", () => {
  expect(getChatVaultMode("gemini-3.8-flash", "readOnly", "all")).toBe("all");
  expect(getChatVaultMode("gemini-3.1-flash-lite-image", "readOnly", "all")).toBe("none");
  expect(getChatVaultMode("gemini-3.8-flash", "readOnly", null)).toBe("readOnly");
  expect(getChatVaultMode("gemma-4-31b-it", "none")).toBe("none");
});
