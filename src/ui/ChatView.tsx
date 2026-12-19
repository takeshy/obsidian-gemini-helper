import { createRoot } from "preact/compat/client";
import { ItemView, WorkspaceLeaf, IconName, TFile } from "obsidian";
import type { GeminiHelperPlugin } from "src/plugin";
import TabContainer, { TabContainerRef, TabType } from "./components/TabContainer";

export const VIEW_TYPE_GEMINI_CHAT = "gemini-chat-view";

export class ChatView extends ItemView {
  plugin: GeminiHelperPlugin;
  reactRoot!: ReturnType<typeof createRoot>;
  private tabContainerRef: TabContainerRef | null = null;
  private widenedSidebar: HTMLElement | null = null;

  constructor(leaf: WorkspaceLeaf, plugin: GeminiHelperPlugin) {
    super(leaf);
    this.plugin = plugin;
  }

  getViewType(): string {
    return VIEW_TYPE_GEMINI_CHAT;
  }

  getDisplayText(): string {
    return "Gemini";
  }

  getIcon(): IconName {
    return "message-square";
  }

  async onOpen(): Promise<void> {
    await Promise.resolve();
    const container = this.containerEl.children[1];
    container.empty();
    this.containerEl.addClass("gemini-helper-chat-leaf");
    container.addClass("gemini-helper-chat-container");

    const root = createRoot(container);
    root.render(
      <TabContainer
        ref={(ref: TabContainerRef | null) => {
          this.tabContainerRef = ref;
        }}
        plugin={this.plugin}
        onToggleSidebarWidth={() => this.toggleSidebarWidth()}
        onReveal={() => { void this.app.workspace.revealLeaf(this.leaf); }}
      />
    );
    this.reactRoot = root;
  }

  async onClose(): Promise<void> {
    // Clear selection highlight when chat view is closed
    this.plugin.clearSelectionHighlight();
    this.widenedSidebar?.removeClass("gemini-helper-wide-sidebar");
    this.reactRoot?.unmount();
    await Promise.resolve();
  }

  private toggleSidebarWidth(): boolean {
    const sidebar = this.containerEl.closest<HTMLElement>(
      ".workspace-split.mod-left-split, .workspace-split.mod-right-split"
    );
    if (!sidebar) return false;
    sidebar.toggleClass("gemini-helper-wide-sidebar", !sidebar.hasClass("gemini-helper-wide-sidebar"));
    const isWide = sidebar.hasClass("gemini-helper-wide-sidebar");
    this.widenedSidebar = isWide ? sidebar : null;
    window.setTimeout(() => this.leaf.onResize(), 0);
    return isWide;
  }

  getActiveChat(): TFile | null {
    return this.tabContainerRef?.getActiveChat() ?? null;
  }

  setActiveChat(chat: TFile | null): void {
    this.tabContainerRef?.setActiveChat(chat);
  }

  setActiveTab(tab: TabType): void {
    this.tabContainerRef?.setActiveTab(tab);
  }

  askSelection(selection: { text: string; sourcePath?: string }): void {
    this.tabContainerRef?.askSelection(selection);
  }

  setChatDraft(content: string): void {
    this.tabContainerRef?.setChatDraft(content);
  }
}
