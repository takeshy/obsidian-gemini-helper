import { requestDecisions, geminiCorsFetch, type DecisionQuestions } from "obsidian-llm-hub-common/core";
import type { GeminiHelperSettings, McpServerConfig, Message, ToolDefinition } from "../types";
import { builtinFolderPath, getBuiltinSkillMetadata } from "./builtinSkills";
import type { SkillMetadata } from "./skillsLoader";

const creatorPath = builtinFolderPath("skill-creator");

interface ChatCapabilities {
  tools: ToolDefinition[];
  skills: SkillMetadata[];
  servers: McpServerConfig[];
  webSearch: boolean;
}

interface RoutingContext {
  history: Message[];
  message: Message;
  requestedSkill?: string;
  signal: AbortSignal;
}

/** Only descriptions and visible chat text go to the decision service. The
 * returned objects always come from the host's already permitted candidates. */
export async function routeChatCapabilities(
  candidates: ChatCapabilities, context: RoutingContext, settings: GeminiHelperSettings,
): Promise<ChatCapabilities & { routed: boolean }> {
  const { signal, requestedSkill, message } = context;
  signal.throwIfAborted();
  if (!settings.chatRoutingEnabled || !settings.googleApiKey.trim()) return { ...candidates, routed: false };

  // The built-in authoring guide can help create the user's first skill.
  // It is a routing candidate only while the chat permits file creation.
  let skillCandidates = candidates.skills;
  if (candidates.tools.some(tool => tool.name === "create_note") && !skillCandidates.some(skill => skill.folderPath === creatorPath)) {
    const creator = getBuiltinSkillMetadata().find(skill => skill.folderPath === creatorPath);
    if (creator) skillCandidates = [...skillCandidates, creator];
  }
  const catalog = [
    ...candidates.tools.map((tool, i) => ({ id: `tool_${i}`, kind: "tool", name: tool.name, description: tool.description })),
    ...skillCandidates.map((skill, i) => ({ id: `skill_${i}`, kind: "skill", name: skill.name, description: skill.description, requested: skill.folderPath === requestedSkill })),
    ...candidates.servers.map((server, i) => ({ id: `server_${i}`, kind: "MCP server", name: server.name, description: server.toolHints?.join(", ") || "" })),
    ...(candidates.webSearch ? [{ id: "web_search", kind: "tool", name: "web_search", description: "Look up current public information on the web." }] : []),
  ];
  if (!catalog.length) return { ...candidates, routed: true };
  const questions: DecisionQuestions = {};
  for (const { id, kind } of catalog) {
    questions[id] = {
      type: "boolean",
      instructions: id === "web_search"
        ? "Would answering accurately require checking current public information or a web source? Select true for the latest model or release, current prices, schedules, news, or a request to search the web. Select false when the user asks to avoid web search or the supplied context already answers the request."
        : `Select the ${kind} identified by ${id} if its described purpose matches the user's request or a supporting step. For a reply to a proposal, use the recent conversation to identify the task being continued. Choose false if this capability has no role in the task.`,
    };
  }
  const input = JSON.stringify({
    recentConversation: context.history.slice(-2).map(({ role, content, skillsUsed }) => ({ role, content: content.slice(-1000), skillsUsed })),
    latestMessage: message.content,
    attachments: message.attachments?.map(({ name, type }) => ({ name, type })),
    candidates: catalog,
  });
  try {
    const answers = await requestDecisions(input, questions, { provider: "gemini", apiKey: settings.googleApiKey, fetchImpl: geminiCorsFetch }, signal);
    signal.throwIfAborted();
    const skills = skillCandidates.filter((skill, i) => skill.folderPath === requestedSkill || answers[`skill_${i}`] === true);
    const creatingSkill = skills.some(skill => skill.folderPath === creatorPath);
    return {
      routed: true,
      tools: candidates.tools.filter((tool, i) => answers[`tool_${i}`] === true
        || (creatingSkill && tool.name === "create_note")
        || (skills.length > 0 && tool.name === "read_note")),
      skills,
      servers: candidates.servers.filter((_, i) => answers[`server_${i}`] === true),
      webSearch: candidates.webSearch && answers.web_search === true,
    };
  } catch {
    signal.throwIfAborted();
    console.warn("[Gemini Helper] Chat routing failed. Using enabled capabilities.");
    return { ...candidates, routed: false };
  }
}

/** Also guard dispatch when a provider replays or invents a tool call. */
export function restrictChatToolCalls<T>(tools: ToolDefinition[], execute: (name: string, args: Record<string, unknown>) => Promise<T>) {
  const allowed = new Set(tools.map(tool => tool.name));
  return (name: string, args: Record<string, unknown>) => allowed.has(name)
    ? execute(name, args) : Promise.resolve({ error: `Tool unavailable for this message: ${name}` });
}
