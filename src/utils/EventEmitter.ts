export * from "obsidian-llm-hub-common/core";

declare module "obsidian-llm-hub-common/core" {
  interface EventMap {
    "vault-tool-mode-changed": [mode: import("../types").VaultToolMode];
  }
}
