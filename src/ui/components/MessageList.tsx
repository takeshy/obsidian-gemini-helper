import { forwardRef } from "preact/compat";
import { MessageList as SharedMessageList, Welcome, type WelcomeProps } from "obsidian-llm-hub-common";
import type { App } from "obsidian";
import type { Message } from "src/types";
import MessageBubble from "./MessageBubble";
import { t } from "src/i18n";

interface DashboardLink {
  basename: string;
  path: string;
}

interface MessageListProps {
  messages: Message[];
  streamingMcpImages?: Message["mcpImages"];
  streamingContent: string;
  streamingThinking: string;
  streamingSearchSuggestions?: string[];
  isLoading: boolean;
  onApplyEdit?: (messageIndex: number) => Promise<void>;
  onDiscardEdit?: (messageIndex: number) => void;
  app: App;
  currentDashboard?: DashboardLink | null;
  onOpenDashboard?: () => void;
  onCreateDashboard?: () => void;
  onAskGeminiHelperHelp?: () => void;
  fileSkill?: WelcomeProps["fileSkill"];
  /** Starts a new chat from the user message at this index. */
  onForkFromMessage?: (messageIndex: number) => void;
}

const MessageList = forwardRef<HTMLDivElement, MessageListProps>((props, ref) => (
  <SharedMessageList
    classPrefix="gemini-helper"
    containerRef={ref}
    messages={props.messages}
    streamingMcpImages={props.streamingMcpImages}
    streamingContent={props.streamingContent}
    streamingThinking={props.streamingThinking}
    isLoading={props.isLoading}
    emptyState={<Welcome
      classPrefix="gemini-helper"
      cardStyle="dashboard"
      title={t("chat.welcomeTitle")} hint={t("chat.welcomeHint")}
      help={{ title: t("chat.helpTitle"), description: t("chat.helpDescription"), label: t("chat.askGeminiHelperHelp"), onClick: props.onAskGeminiHelperHelp }}
      dashboard={{ title: t("chat.dashboardTitle"), description: t("chat.dashboardDescription"), openLabel: t("chat.openCurrentDashboard"), createLabel: t("chat.createDashboard"), current: props.currentDashboard, onOpen: props.onOpenDashboard, onCreate: props.onCreateDashboard }}
      fileSkill={props.fileSkill}
      tips={[{ text: t("chat.welcomeImage") }, { text: t("chat.welcomeCompact") }, { text: t("chat.welcomeNewChat") }]}
    />}
    renderMessage={(message, index, sourceFileName) => <MessageBubble
      message={message} app={props.app}
      sourceFileName={sourceFileName}
      onApplyEdit={props.onApplyEdit ? () => props.onApplyEdit!(index) : undefined}
      onDiscardEdit={props.onDiscardEdit ? () => props.onDiscardEdit!(index) : undefined}
      onFork={props.onForkFromMessage && message.role === "user" ? () => props.onForkFromMessage!(index) : undefined}
    />}
    renderStreamingMessage={message => <MessageBubble message={{ ...message, searchSuggestions: props.streamingSearchSuggestions }} isStreaming app={props.app}  />}
  />
));
export default MessageList;
