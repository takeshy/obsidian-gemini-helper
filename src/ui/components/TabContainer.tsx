import { forwardRef, useImperativeHandle, useRef, useState } from "preact/compat";
import type { GeminiHelperPlugin } from "src/plugin";
import type { TFile } from "obsidian";
import Chat, { ChatRef } from "./Chat";
import { WorkflowPanel } from "./workflow/WorkflowPanel";
import { t } from "src/i18n";

export type TabType = "chat" | "workflow";

export interface TabContainerRef {
  getActiveChat: () => TFile | null;
  setActiveChat: (chat: TFile | null) => void;
  setActiveTab: (tab: TabType) => void;
  askSelection: (selection: { text: string; sourcePath?: string }) => void;
  setChatDraft: (content: string) => void;
}

interface TabContainerProps {
  plugin: GeminiHelperPlugin;
  onToggleSidebarWidth: () => boolean;
  onReveal: () => void;
}

const TabContainer = forwardRef<TabContainerRef, TabContainerProps>(
  ({ plugin, onToggleSidebarWidth, onReveal }, ref) => {
    const [activeTab, setActiveTab] = useState<TabType>("chat");
    const chatRef = useRef<ChatRef>(null);

    useImperativeHandle(ref, () => ({
      getActiveChat: () => chatRef.current?.getActiveChat() ?? null,
      setActiveChat: (chat: TFile | null) => chatRef.current?.setActiveChat(chat),
      setActiveTab: (tab: TabType) => setActiveTab(tab),
      askSelection: (selection) => {
        setActiveTab("chat");
        chatRef.current?.askSelection(selection);
      },
      setChatDraft: (content) => {
        setActiveTab("chat");
        chatRef.current?.setDraft(content);
      },
    }));

    return (
      <div className="gemini-helper-tab-container">
        <div className="gemini-helper-tab-bar">
          <button
            className={`gemini-helper-tab ${activeTab === "chat" ? "active" : ""}`}
            onClick={() => setActiveTab("chat")}
          >
            {t("chat.title")}
          </button>
          <button
            className={`gemini-helper-tab ${activeTab === "workflow" ? "active" : ""}`}
            onClick={() => setActiveTab("workflow")}
          >
            {t("tab.workflowSkill")}
          </button>
        </div>
        <div className="gemini-helper-tab-content">
          <div className={`gemini-helper-tab-panel ${activeTab === "chat" ? "is-active" : ""}`}>
            <Chat ref={chatRef} plugin={plugin} onToggleSidebarWidth={onToggleSidebarWidth} onRevealChat={() => { setActiveTab("chat"); onReveal(); }} />
          </div>
          <div className={`gemini-helper-tab-panel ${activeTab === "workflow" ? "is-active" : ""}`}>
            <WorkflowPanel app={plugin.app} />
          </div>
        </div>
      </div>
    );
  }
);

TabContainer.displayName = "TabContainer";

export default TabContainer;
