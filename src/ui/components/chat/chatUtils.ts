import { limitConversationHistory, messagesForModel } from "obsidian-llm-hub-common/chat";
import type { Message } from "src/types";

export * from "obsidian-llm-hub-common/chat";

export function prepareGeminiChatHistory(history: Message[], current: Message, maxPreviousMessages: number) {
  const messages = messagesForModel(limitConversationHistory([...history, current], maxPreviousMessages));
  let previousInteractionId: string | undefined;
  if (maxPreviousMessages > 0) {
    for (let i = history.length - 1; i >= 0; i--) {
      if (history[i].role === "assistant") {
        previousInteractionId = history[i].interactionId;
        break;
      }
    }
  }
  return { messages, previousInteractionId };
}
