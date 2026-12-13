import type { App } from "obsidian";
import type { LoadedSkill } from "obsidian-llm-hub-common/skills";
import { createSkillToolset, type LiveWorkflowOptions } from "obsidian-llm-hub-common/workflow";

/** Chat, Live and Dashboard share the same Vault scope and use native tool calls. */
export function createGeminiSkillToolset(app: App, skills: LoadedSkill[], vaultToolAllowedFolders: string[] | undefined, live?: LiveWorkflowOptions) {
  return createSkillToolset(app, skills, { vaultToolAllowedFolders, readSkillMarker: false, live });
}
