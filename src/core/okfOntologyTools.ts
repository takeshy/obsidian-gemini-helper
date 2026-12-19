// Standalone files and OKF bundles use the same tool definitions.
import type { App, TFile } from "obsidian";
import { getLocale } from "obsidian-llm-hub-common/i18n";
import {
  ONTOLOGY_TOOLS,
  createOkfOntologyToolContext,
  executeOntologyTool,
  isOntologyToolName,
} from "obsidian-llm-hub-common/skills";

export { ONTOLOGY_TOOLS, isOntologyToolName };

export function executeOkfOntologyTool(
  app: App,
  root: string | null,
  activeBundleIds: readonly string[],
  name: string,
  args: Record<string, unknown>,
  files: readonly TFile[] = [],
): Promise<Record<string, unknown>> {
  return executeOntologyTool(name, args, createOkfOntologyToolContext(app, root, activeBundleIds, getLocale(), files));
}
