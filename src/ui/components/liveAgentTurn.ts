import type { LiveWorkflowOptions } from "obsidian-llm-hub-common/workflow";
import type { ChatTurnUi } from "obsidian-llm-hub-common/chat";
import type { Message } from "src/types";
import type { LiveChatHistory } from "./liveChatHistory";

/** Run the regular chat pipeline, with Live owning the transcript and its save queue. */
export class LiveAgentTurn {
  private reply?: Message;
  private error?: string;
  private cancel?: () => void;
  feedback?: { filePath: string; request: string };
  readonly messages: Message[];

  constructor(
    private history: LiveChatHistory,
    readonly live: LiveWorkflowOptions,
    private isCurrent: () => boolean,
    private isFeedback = false,
  ) {
    const messages = history.messages;
    // Chat will add the tool prompt as the current user message.
    this.messages = !isFeedback && messages.length > history.initialMessages.length && messages[messages.length - 1].role === "user"
      ? messages.slice(0, -1) : messages;
  }

  bind(ui: ChatTurnUi): ChatTurnUi {
    this.live.signal.throwIfAborted();
    return {
      ...ui,
      messages: this.messages,
      // The voice transcript already shows the user's words.
      setMessages: () => {},
      describeError: error => (this.error = ui.describeError(error)),
      createStreamSession: () => {
        const session = ui.createStreamSession();
        this.cancel = () => {
          if (session.isActive()) ui.abortControllerRef.current?.abort();
        };
        this.live.signal.addEventListener("abort", this.cancel, { once: true });
        return {
          ...session,
          saveResult: messages => {
            if (!session.isActive() || !this.isCurrent() || this.live.signal.aborted) return Promise.resolve();
            const reply = messages[messages.length - 1];
            const merged = this.history.appendReply(messages[messages.length - 2], reply, this.isFeedback);
            if (merged) {
              this.reply = reply;
              ui.setMessages(merged);
            }
            return Promise.resolve();
          },
        };
      },
    };
  }

  dispose() { if (this.cancel) this.live.signal.removeEventListener("abort", this.cancel); }

  result() {
    this.live.signal.throwIfAborted();
    if (this.error) return { error: this.error };
    if (!this.reply || !this.isCurrent()) return { error: "Chat did not complete the request." };
    const text = this.reply.content;
    if (!text) return { error: "No text returned. Check the chat for details." };
    return { result: text.slice(0, 16000), truncated: text.length > 16000 };
  }
}
