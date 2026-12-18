// The workflow format the AI writes against lives in the shared library, beside the
// executor it describes. This file only tells it what this plugin offers.
import { getDecisionModelOptions } from "./handlers/decision";
import { getAvailableModels, migrateModelName } from "src/types";
import type { GeminiHelperPlugin } from "src/plugin";
import {
  getWorkflowSpecification as getSharedSpecification,
  getWorkflowNodeSpec as getSharedNodeSpec,
  WORKFLOW_SPECIFICATION as SHARED_SPECIFICATION,
  handleGetWorkflowSpec as handleSharedGetWorkflowSpec,
  type WorkflowSpecContext,
} from "obsidian-llm-hub-common/workflow";

export {
  GET_WORKFLOW_SPEC_TOOL,
  GET_WORKFLOW_SPEC_TOOL_NAME,
  type WorkflowSpecContext,
} from "obsidian-llm-hub-common/workflow";

// The shared file-save example hardcodes an older image model outside the model list.
function updateModelExamples(spec: string): string {
  return spec.replace(/^( +model: )(gemini-[\w.-]+)$/gm,
    (_line, prefix: string, model: string) => prefix + migrateModelName(model));
}

export const WORKFLOW_SPECIFICATION = updateModelExamples(SHARED_SPECIFICATION);

export function getWorkflowSpecification(context: WorkflowSpecContext): string {
  return updateModelExamples(getSharedSpecification(context));
}

export function getWorkflowNodeSpec(nodeTypes: string[] | undefined, context: WorkflowSpecContext): string {
  return updateModelExamples(getSharedNodeSpec(nodeTypes, context));
}

/** Build the spec context from the plugin's current settings & workspace state. */
export function buildWorkflowSpecContext(plugin: GeminiHelperPlugin): WorkflowSpecContext {
  // Without an API key no model can run, so a command node has nothing to offer.
  const modelNames = plugin.settings.googleApiKey
    ? getAvailableModels(plugin.settings.apiPlan).map(model => model.name)
    : [];
  return {
    modelNames,
    decisionModelNames: getDecisionModelOptions(plugin.settings).map(model => model.value),
    mcpServers: plugin.settings.mcpServers || [],
    ragSettingNames: Object.keys(plugin.workspaceState.ragSettings || {}),
  };
}

export function handleGetWorkflowSpec(
  args: Record<string, unknown>,
  plugin: GeminiHelperPlugin,
): { result: string } {
  const { result } = handleSharedGetWorkflowSpec(args, buildWorkflowSpecContext(plugin));
  return { result: updateModelExamples(result) };
}

/** The spec as this plugin's current configuration renders it. */
export function getPluginWorkflowSpecification(plugin: GeminiHelperPlugin): string {
  return getWorkflowSpecification(buildWorkflowSpecContext(plugin));
}
