// The OKF ontology tools live in the shared library. They are offered with
// read_okf_document, so the okf-ontology skill can validate what it writes
// and chats can classify facts against a bundle's ontology.md.
import type { App } from "obsidian";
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
): Promise<Record<string, unknown>> {
  return executeOntologyTool(name, args, createOkfOntologyToolContext(app, root, activeBundleIds, getLocale()));
}
