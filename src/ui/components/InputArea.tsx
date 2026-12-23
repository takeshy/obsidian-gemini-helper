import type { TargetedClipboardEvent, TargetedEvent, TargetedKeyboardEvent } from "preact";
import type { ChatWriteApproval } from "obsidian-llm-hub-common/core";
import { chooseWriteApprovalTarget } from "obsidian-llm-hub-common/vault";
import { formatComposerMention } from "obsidian-llm-hub-common/chat";
import { CollapsedInput } from "obsidian-llm-hub-common";
import ModelSelector from "./ModelSelector";
import { InputArea as SharedInputArea } from "obsidian-llm-hub-common";
import { Composer, Autocomplete, Attachments, VaultToolControl, WriteApprovalChip, ChipRow, ReadAloudChip, VoiceConversationChip, InputButtons, SearchSelector, ModelRow, ModelDropdown } from "obsidian-llm-hub-common";
import { useState, useRef, useEffect, useLayoutEffect, forwardRef, useImperativeHandle } from "preact/compat";
import { Eye } from "lucide-preact";
import type { GeminiHelperPlugin } from "src/plugin";
import { useChatSelection } from "./chat/useChatSelection";
import { Notice, Platform } from "obsidian";
import { isImageGenerationModel, type ModelInfo, type ModelType, type Attachment, type SlashCommand, type McpServerConfig, type VaultToolMode, type ReasoningEffort } from "src/types";
import type { SkillMetadata } from "src/core/skillsLoader";
import type { OkfBundle } from "src/core/okfLoader";
import SkillSelector from "./SkillSelector";
import { KnowledgeSelector } from "obsidian-llm-hub-common/modals";
import { t } from "src/i18n";
import { readMacClipboardImage } from "./chat/macClipboardImage";
import { isCaretOnFirstLine, isCaretOnLastLine } from "./chat/chatUtils";
import {
  acceptedAttachmentTypes,
  attachmentKindFor,
  detectComposerTrigger,
  fileToAttachment,
  isAttachmentRejection,
} from "obsidian-llm-hub-common/chat";
import type { VoiceChatSettings, VoiceConversationSession } from "obsidian-llm-hub-common/chat";
import { clampReadAloudRate, MAX_READ_ALOUD_RATE, MIN_READ_ALOUD_RATE } from "obsidian-llm-hub-common/chat";

// Built-in command definition (not user-configurable)
interface BuiltInCommand {
  id: string;
  name: string;
  description: string;
  isBuiltIn: true;
}

interface InputAreaProps {
  onSelectionHover: () => (() => void) | void;
  onSend: (content: string, attachments?: Attachment[], skillPath?: string) => void | Promise<void>;
  onStop?: () => void;
  isLoading: boolean;
  model: ModelType;
  onModelChange: (model: ModelType) => void;
  availableModels: ModelInfo[];
  allowWebSearch: boolean;
  webSearchEnabled: boolean;
  onWebSearchChange: (enabled: boolean) => void;
  ragEnabled: boolean;
  ragSettings: string[];
  selectedRagSetting: string | null;
  onRagSettingChange: (setting: string | null) => void;
  chatWriteApproval: ChatWriteApproval;
  onWriteApprovalChange: (approval: ChatWriteApproval) => void;
  writeTargetFolders?: string[];
  vaultToolMode: VaultToolMode;
  onVaultToolModeChange: (mode: VaultToolMode) => void;
  vaultToolModeOnlyNone: boolean; // When true, only "none" option is available
  reasoningEffort: ReasoningEffort;
  reasoningEffortOptions: ReasoningEffort[]; // Empty when the model has no configurable thinking
  onReasoningEffortChange: (effort: ReasoningEffort) => void;
  autoToolSelection?: { enabled: boolean; onChange: (enabled: boolean) => void };
  mcpServers: McpServerConfig[]; // MCP server configurations
  onMcpServerToggle: (serverName: string, enabled: boolean) => void; // Per-server toggle handler
  okfBundles: OkfBundle[]; // Discovered OKF knowledge bundles (empty when OKF is off)
  activeOkfBundleIds: string[]; // Bundle ids active for this chat
  onToggleOkfBundle: (id: string) => void; // Toggle a bundle on/off for this chat
  onVaultToolMenuOpen?: () => void; // Called when the vault tool menu opens (refresh bundles)
  slashCommands: SlashCommand[];
  onClearSlashCommand: () => void;
  onSlashCommand: (command: SlashCommand) => string;
  availableSkills: SkillMetadata[];
  activeSkillPaths: string[];
  onToggleSkill: (folderPath: string) => void;
  onCompact?: () => void; // Built-in /compact command handler
  messageCount?: number; // Number of messages (to enable/disable /compact)
  isCompacting?: boolean; // Whether compact is in progress
  vaultFiles: string[];
  plugin: GeminiHelperPlugin;
  maxPreviousMessages: number;
  onMaxPreviousMessagesChange: (count: number) => void;
  inputHistory: string[];
  onInputHistoryAdd: (prompt: string) => void;
  voiceChatSettings: VoiceChatSettings;
  voiceConversation: VoiceConversationSession;
  onAutoReadAloudChange: (enabled: boolean) => void;
  onReadAloudRateChange: (rate: number) => void;
}

export interface InputAreaHandle {
  setInputValue: (value: string) => void;
  getInputValue: () => string;
  focus: () => void;
  addAttachments: (attachments: Attachment[]) => void;
}

// Mention candidates (special variables + vault files)
interface MentionItem {
  value: string;
  description: string;
  kind: "variable" | "mention" | "wikilink";
}

// 対応ファイル形式
/** Least restricted first: the Vault tool button reads as inactive only on the first. */
const VAULT_TOOL_MODES = [
  { id: "all" as VaultToolMode, label: t("input.vaultToolAll"), description: t("input.vaultToolAllDesc") },
  { id: "noSearch" as VaultToolMode, label: t("input.vaultToolNoSearch"), description: t("input.vaultToolNoSearchDesc") },
  { id: "readOnly" as VaultToolMode, label: t("input.vaultToolReadOnly"), description: t("input.vaultToolReadOnlyDesc") },
  { id: "none" as VaultToolMode, label: t("input.vaultToolNone"), description: t("input.vaultToolNoneDesc") },
];

const InputArea = forwardRef<InputAreaHandle, InputAreaProps>(function InputArea({
  onSend,
  onStop,
  isLoading,
  model,
  onModelChange,
  availableModels,
  allowWebSearch,
  webSearchEnabled,
  onWebSearchChange,
  ragEnabled,
  ragSettings,
  selectedRagSetting,
  onRagSettingChange,
  chatWriteApproval,
  onWriteApprovalChange,
  writeTargetFolders,
  vaultToolMode,
  onVaultToolModeChange,
  vaultToolModeOnlyNone,
  reasoningEffort,
  reasoningEffortOptions,
  onReasoningEffortChange,
  autoToolSelection,
  mcpServers,
  onMcpServerToggle,
  okfBundles,
  activeOkfBundleIds,
  onToggleOkfBundle,
  onVaultToolMenuOpen,
  slashCommands,
  onSlashCommand,
  onClearSlashCommand,
  availableSkills,
  activeSkillPaths,
  onToggleSkill,
  onCompact,
  messageCount = 0,
  isCompacting = false,
  vaultFiles,
  plugin,
  onSelectionHover,
  maxPreviousMessages,
  onMaxPreviousMessagesChange,
  inputHistory,
  onInputHistoryAdd,
  voiceChatSettings,
  voiceConversation,
  onAutoReadAloudChange,
  onReadAloudRateChange,
}, ref) {
  const [input, setInput] = useState("");
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([]);
  const [collapseRequested, setIsCollapsed] = useState(false);
  // Keep the shared composer and its stop control accessible throughout a response.
  const isCollapsed = collapseRequested && !isLoading;
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [autocompleteIndex, setAutocompleteIndex] = useState(0);
  const [filteredCommands, setFilteredCommands] = useState<(SlashCommand | BuiltInCommand)[]>([]);
  // Mention autocomplete state
  const [showMentionAutocomplete, setShowMentionAutocomplete] = useState(false);
  const [mentionIndex, setMentionIndex] = useState(0);
  const [filteredMentions, setFilteredMentions] = useState<MentionItem[]>([]);
  const [mentionStartPos, setMentionStartPos] = useState(0);
  const [showVaultToolMenu, setShowVaultToolMenu] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { app } = plugin;
  const { hasSelection, prefillSelection } = useChatSelection(plugin, textareaRef, setInput);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mentionAutocompleteRef = useRef<HTMLDivElement>(null);
  const vaultToolMenuRef = useRef<HTMLDivElement>(null);
  const historyIndexRef = useRef<number | null>(null);
  const historyDraftRef = useRef("");

  // Keep the response visible on mobile, then restore the normal input area.
  useEffect(() => {
    if (!Platform.isMobile) return;
    setIsCollapsed(isLoading);
    if (isLoading) {
      textareaRef.current?.blur();
      setShowAutocomplete(false);
      setShowMentionAutocomplete(false);
      setShowVaultToolMenu(false);
    }
  }, [isLoading]);

  // Scroll to selected mention item
  useEffect(() => {
    if (showMentionAutocomplete && mentionAutocompleteRef.current) {
      const container = mentionAutocompleteRef.current;
      const activeItem = container.children[mentionIndex] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({ block: "nearest" });
      }
    }
  }, [mentionIndex, showMentionAutocomplete]);

  // Fit the popup above the Vault button, within the visible part of the chat.
  useLayoutEffect(() => {
    const anchor = vaultToolMenuRef.current;
    const input = textareaRef.current;
    if (!Platform.isMobile || !showVaultToolMenu || !anchor || !input) return;
    const composer = anchor.closest(".gemini-helper-input-container");
    const panel = anchor.closest(".gemini-helper-tab-panel");
    if (!composer || !panel) return;

    const viewport = anchor.ownerDocument.defaultView?.visualViewport;
    const fitMenu = () => {
      const button = anchor.getBoundingClientRect();
      const bounds = input.getBoundingClientRect();
      const top = Math.max(panel.getBoundingClientRect().top, viewport?.offsetTop ?? 0);
      const bottom = viewport ? Math.min(button.top, viewport.offsetTop + viewport.height) : button.top;
      const width = Math.min(320, bounds.width);
      anchor.setCssProps({
        "--gemini-helper-vault-menu-width": `${width}px`,
        "--gemini-helper-vault-menu-left": `${Math.min(0, bounds.right - button.left - width)}px`,
        "--gemini-helper-vault-menu-offset": `${button.top - bottom}px`,
        // Leave 8px above the menu and 4px between the menu and button.
        "--gemini-helper-vault-menu-height": `${Math.max(0, bottom - top - 12)}px`,
      });
    };
    fitMenu();
    const observer = new ResizeObserver(fitMenu);
    observer.observe(panel);
    observer.observe(input);
    observer.observe(composer);
    viewport?.addEventListener("resize", fitMenu);
    viewport?.addEventListener("scroll", fitMenu);
    return () => {
      observer.disconnect();
      viewport?.removeEventListener("resize", fitMenu);
      viewport?.removeEventListener("scroll", fitMenu);
    };
  }, [showVaultToolMenu]);

  // Close vault tool menu when clicking outside
  useEffect(() => {
    if (!showVaultToolMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (vaultToolMenuRef.current && !vaultToolMenuRef.current.contains(e.target as Node)) {
        setShowVaultToolMenu(false);
      }
    };
    activeDocument.addEventListener("mousedown", handleClickOutside);
    return () => activeDocument.removeEventListener("mousedown", handleClickOutside);
  }, [showVaultToolMenu]);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    setInputValue: (value: string) => {
      setInput(value);
      historyIndexRef.current = null;
      historyDraftRef.current = "";
    },
    getInputValue: () => input,
    focus: () => textareaRef.current?.focus(),
    addAttachments: (attachments: Attachment[]) => setPendingAttachments(prev => [...prev, ...attachments]),
  }));

  // Auto-resize textarea based on content
  useEffect(() => {
    // Only measure the inline editor. The dialog fills the visible chat panel.
    // The shared stylesheet reads the height from a variable, so the expanded
    // input's own height rule is not overridden by an inline style.
    const textarea = textareaRef.current;
    if (!textarea || textarea.closest('[role="dialog"]')) return;
    textarea.setCssProps({ "--gemini-helper-input-height": "auto" });
    const height = `${Math.min(textarea.scrollHeight, 200)}px`;
    textarea.setCssProps({ "--gemini-helper-input-height": height });
  }, [input]);

  // Build mention candidates
  const buildMentionCandidates = (query: string): MentionItem[] => {
    const hasActiveNote = !!app.workspace.getActiveFile();
    const variables: MentionItem[] = [
      // Only show {selection} if there's an active selection
      ...(hasSelection ? [{ value: "{selection}", description: t("input.selectionVariable"), kind: "variable" as const }] : []),
      // Only show {content} if there's an active note
      ...(hasActiveNote ? [{ value: "{content}", description: t("input.contentVariable"), kind: "variable" as const }] : []),
    ];
    const files: MentionItem[] = vaultFiles.map((f) => ({
      value: f,
      description: t("input.vaultFile"),
      kind: "mention",
    }));
    const all = [...variables, ...files];
    if (!query) return all.slice(0, 10);
    const lowerQuery = query.toLowerCase();
    return all.filter((item) => item.value.toLowerCase().includes(lowerQuery)).slice(0, 10);
  };

  const buildWikilinkCandidates = (query: string): MentionItem[] => {
    const lowerQuery = query.toLowerCase();
    const files = vaultFiles
      .filter((file) => !lowerQuery || file.toLowerCase().includes(lowerQuery))
      .slice(0, 10)
      .map((file) => ({
        value: file,
        description: t("input.vaultFile"),
        kind: "wikilink" as const,
      }));
    return files;
  };

  const handleSubmit = () => {
    if ((input.trim() || pendingAttachments.length > 0) && !isLoading) {
      // Intercept /compact command
      if (input.trim() === "/compact" && onCompact) {
        if (messageCount >= 2) {
          setInput("");
          onCompact();
        }
        return;
      }
      // Intercept /skillFolder command — send with skill path as metadata
      if (input.trim().startsWith("/")) {
        const trimmed = input.trim();
        for (const skill of availableSkills) {
          const folderName = skill.folderPath.split("/").pop() || "";
          const prefix = `/${folderName}`;
          if (trimmed.toLowerCase().startsWith(prefix.toLowerCase()) &&
              (trimmed.length === prefix.length || /\s/.test(trimmed[prefix.length]))) {
            const userMessage = trimmed.slice(prefix.length).trim();
            onInputHistoryAdd(input);
            void onSend(userMessage, pendingAttachments.length > 0 ? pendingAttachments : undefined, skill.folderPath);
            setInput("");
            setPendingAttachments([]);
            historyIndexRef.current = null;
            historyDraftRef.current = "";
            return;
          }
        }
      }
      if (input.trim()) onInputHistoryAdd(input);
      void onSend(input, pendingAttachments.length > 0 ? pendingAttachments : undefined);
      setInput("");
      setPendingAttachments([]);
      historyIndexRef.current = null;
      historyDraftRef.current = "";
    }
  };

  // Text from a popup opened for a conversation that has since ended, or one
  // that answered while a turn was still running: keep the words at the caret
  // instead of sending them.
  const insertDictation = (text: string) => {
    const caret = textareaRef.current?.selectionStart ?? input.length;
    const end = textareaRef.current?.selectionEnd ?? caret;
    const before = input.slice(0, caret);
    const separator = before && !/\s$/.test(before) ? " " : "";
    const next = before + separator + text + input.slice(end);
    setInput(next);
    const position = before.length + separator.length + text.length;
    window.setTimeout(() => {
      textareaRef.current?.focus();
      textareaRef.current?.setSelectionRange(position, position);
    }, 0);
  };

  const handleVoiceSubmit = (content: string) => {
    if (!content.trim() || isLoading) return;
    onInputHistoryAdd(content);
    void onSend(content, pendingAttachments.length > 0 ? pendingAttachments : undefined);
    setInput("");
    setPendingAttachments([]);
    historyIndexRef.current = null;
    historyDraftRef.current = "";
  };

  const handleInputChange = (e: TargetedEvent<HTMLTextAreaElement>) => {
    const value = (e.target as HTMLInputElement).value;
    const cursorPos = (e.target as HTMLTextAreaElement).selectionStart;
    setInput(value);
    if (!value.trim()) onClearSlashCommand();
    historyIndexRef.current = null;

    // Check for slash command trigger (only at start of input)
    if (value.startsWith("/")) {
      const query = value.slice(1).toLowerCase();

      // Build built-in commands list
      const builtInCommands: BuiltInCommand[] = [];
      if (onCompact && messageCount >= 2) {
        builtInCommands.push({
          id: "__compact__",
          name: "compact",
          description: t("command.compact"),
          isBuiltIn: true,
        });
      }

      // Add all skills as built-in commands (use folder name as command name)
      for (const skill of availableSkills) {
        const folderName = skill.folderPath.split("/").pop() || "";
        builtInCommands.push({
          id: `__skill__${skill.folderPath}`,
          name: folderName,
          description: `${skill.name}${skill.description ? ` - ${skill.description}` : ""}`,
          isBuiltIn: true,
        });
      }

      // Filter both user-defined and built-in commands
      const userMatches = slashCommands.filter((cmd) =>
        cmd.name.toLowerCase().startsWith(query)
      );
      const builtInMatches = builtInCommands.filter((cmd) =>
        cmd.name.toLowerCase().startsWith(query)
      );
      const matches: (SlashCommand | BuiltInCommand)[] = [...userMatches, ...builtInMatches];
      setFilteredCommands(matches);
      setShowAutocomplete(matches.length > 0);
      setAutocompleteIndex(0);
      setShowMentionAutocomplete(false);
      return;
    } else {
      setShowAutocomplete(false);
    }

    // Which menu the text calls for is decided in the shared library, so the
    // three plugins cannot disagree about when one opens.
    const trigger = detectComposerTrigger(value, cursorPos);
    if (trigger && trigger.kind !== "command") {
      const mentions = trigger.kind === "wikilink"
        ? buildWikilinkCandidates(trigger.query)
        : buildMentionCandidates(trigger.query);
      setFilteredMentions(mentions);
      setMentionStartPos(trigger.startPos);
      setShowMentionAutocomplete(mentions.length > 0);
      setMentionIndex(0);
      return;
    }
    setShowMentionAutocomplete(false);
  };

  const selectCommand = (command: SlashCommand | BuiltInCommand) => {
    setShowAutocomplete(false);
    if ("isBuiltIn" in command && command.isBuiltIn) {
      // Handle built-in commands
      if (command.id === "__compact__" && onCompact) {
        setInput("");
        onCompact();
      }
      // Handle skill — put "/<skill> " in the input so the request can be
      // written after it; submitting then sends it with the skill.
      if (command.id.startsWith("__skill__")) {
        const text = `/${command.name} `;
        setInput(text);
        window.setTimeout(() => {
          const textarea = textareaRef.current;
          if (!textarea) return;
          textarea.focus();
          textarea.setSelectionRange(text.length, text.length);
        }, 0);
      }
      return;
    }
    const resolvedPrompt = onSlashCommand(command as SlashCommand);
    setInput(resolvedPrompt);
    textareaRef.current?.focus();
  };

  const selectMention = (mention: MentionItem) => {
    // Replace @query / [[query with the selected value
    const cursorPos = textareaRef.current?.selectionStart || input.length;
    const before = input.substring(0, mentionStartPos);
    const after = input.substring(cursorPos);
    const inserted = formatComposerMention(mention.value, mention.kind);
    const newInput = before + inserted + after;
    setInput(newInput);
    setShowMentionAutocomplete(false);
    // Set cursor position after the inserted mention
    window.setTimeout(() => {
      const newPos = mentionStartPos + inserted.length;
      textareaRef.current?.setSelectionRange(newPos, newPos);
      textareaRef.current?.focus();
    }, 0);
  };

  const handleKeyDown = (e: TargetedKeyboardEvent<HTMLTextAreaElement>) => {
    if (Platform.isMacOS && e.isTrusted && e.metaKey && !e.shiftKey && !e.altKey && !e.ctrlKey
      && e.key.toLowerCase() === "v" && !isLoading && !isCompacting) {
      const image = readMacClipboardImage();
      if (image) {
        e.preventDefault();
        e.stopPropagation();
        void addFiles([image]);
        return;
      }
    }
    // Slash command autocomplete
    if (showAutocomplete) {
      if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
        e.preventDefault();
        setAutocompleteIndex((prev) =>
          Math.min(prev + 1, filteredCommands.length - 1)
        );
        return;
      }
      if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
        e.preventDefault();
        setAutocompleteIndex((prev) => Math.max(prev - 1, 0));
        return;
      }
      if (e.key === "Enter" && !e.isComposing && filteredCommands.length > 0) {
        e.preventDefault();
        selectCommand(filteredCommands[autocompleteIndex]);
        return;
      }
      if (e.key === "Escape") {
        setShowAutocomplete(false);
        return;
      }
    }

    // Mention autocomplete
    if (showMentionAutocomplete) {
      if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
        e.preventDefault();
        setMentionIndex((prev) =>
          Math.min(prev + 1, filteredMentions.length - 1)
        );
        return;
      }
      if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
        e.preventDefault();
        setMentionIndex((prev) => Math.max(prev - 1, 0));
        return;
      }
      // Ctrl+Shift+O to preview (open) the selected file
      if (e.key === "O" && e.ctrlKey && e.shiftKey && filteredMentions.length > 0) {
        e.preventDefault();
        const mention = filteredMentions[mentionIndex];
        if (mention && mention.kind !== "variable") {
          void app.workspace.openLinkText(mention.value, "", true);
          // Return focus to textarea after opening
          window.setTimeout(() => textareaRef.current?.focus(), 100);
        }
        return;
      }
      if (e.key === "Enter" && !e.isComposing && filteredMentions.length > 0) {
        e.preventDefault();
        selectMention(filteredMentions[mentionIndex]);
        return;
      }
      if (e.key === "Escape") {
        setShowMentionAutocomplete(false);
        return;
      }
    }

    if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && inputHistory.length > 0
      && e.currentTarget.selectionStart === e.currentTarget.selectionEnd) {
      const caret = e.currentTarget.selectionStart;
      if (e.key === "ArrowUp" && isCaretOnFirstLine(input, caret)) {
        e.preventDefault();
        const nextIndex = historyIndexRef.current === null
          ? inputHistory.length - 1
          : Math.max(0, historyIndexRef.current - 1);
        if (historyIndexRef.current === null) historyDraftRef.current = input;
        historyIndexRef.current = nextIndex;
        setInput(inputHistory[nextIndex]);
        return;
      }
      if (e.key === "ArrowDown" && historyIndexRef.current !== null && isCaretOnLastLine(input, caret)) {
        e.preventDefault();
        const nextIndex = historyIndexRef.current + 1;
        if (nextIndex >= inputHistory.length) {
          historyIndexRef.current = null;
          setInput(historyDraftRef.current);
        } else {
          historyIndexRef.current = nextIndex;
          setInput(inputHistory[nextIndex]);
        }
        return;
      }
    }

    // IME変換中はEnterで送信しない
    // モバイルではEnterで送信しない（Shift+Enterが難しいため）
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !Platform.isMobile) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const addFiles = async (files: File[]) => {
    const attachments: Attachment[] = [];
    for (const file of files) {
      const attachment = await processFile(file);
      if (attachment) attachments.push(attachment);
    }
    if (attachments.length) setPendingAttachments(prev => [...prev, ...attachments]);
  };

  const handleImagePaste = (event: TargetedClipboardEvent<HTMLTextAreaElement>) => {
    if (isLoading || isCompacting) return;
    if (!event.clipboardData) return;
    const { files, items } = event.clipboardData;
    const clipboardFiles = files.length ? Array.from(files) : Array.from(items)
      .filter(item => item.kind === "file")
      .map(item => item.getAsFile())
      .filter((file): file is File => file !== null);
    const images = clipboardFiles.filter(file => attachmentKindFor(file, ["image"]));
    if (!images.length && Platform.isMacOS && event.isTrusted && !event.clipboardData.getData("text/plain")) {
      const image = readMacClipboardImage();
      if (image) images.push(image);
    }
    if (!images.length) return;

    event.preventDefault();
    void addFiles(images);
  };

  const handleFileSelect = async (e: TargetedEvent<HTMLInputElement>) => {
    const files = (e.target as HTMLInputElement).files;
    if (!files) return;
    await addFiles(Array.from(files));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const processFile = async (file: File): Promise<Attachment | null> => {
    const result = await fileToAttachment(file);
    if (isAttachmentRejection(result)) {
      if (result.reason === "too-large") new Notice(t("input.fileTooLarge", { name: file.name }));
      return null;
    }
    return result;
  };

  const removeAttachment = (index: number) => {
    setPendingAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const getAllAcceptedTypes = () => {
    return acceptedAttachmentTypes();
  };

  const writesAvailable = !vaultToolModeOnlyNone && !isImageGenerationModel(model) && (vaultToolMode === "all" || vaultToolMode === "noSearch");
  return (
    <SharedInputArea classPrefix="gemini-helper" modifiers={[isCollapsed && "collapsed"]} collapsed={isCollapsed}
      beforeInput={<>
      <ChipRow classPrefix="gemini-helper">
        {writesAvailable && chatWriteApproval.enabled && <WriteApprovalChip classPrefix="gemini-helper" target={chatWriteApproval.target} />}
        {/* Reading aloud stays visible outside the transcript while it is on */}
        {!isCollapsed && voiceChatSettings.autoReadAloud && <ReadAloudChip
          classPrefix="gemini-helper"
          label={t("input.readAloudChip")}
          removeTitle={t("input.readAloudChipOff")}
          onDisable={() => onAutoReadAloudChange(false)}
        />}

        {!isCollapsed && voiceConversation.active && <VoiceConversationChip
          classPrefix="gemini-helper"
          label={t("input.voiceConversationChip")}
          removeTitle={t("input.voiceConversationEnd")}
          onEnd={voiceConversation.end}
        />}

      </ChipRow>

      {/* Pending attachments display */}
      {!isCollapsed && pendingAttachments.length > 0 && (
        <Attachments classPrefix="gemini-helper" attachments={pendingAttachments} pending onRemove={removeAttachment} removeLabel={t("input.removeAttachment")} />
      )}

      </>}
      accessories={<>
          {/* Slash command autocomplete */}
          {showAutocomplete && (
          <Autocomplete classPrefix="gemini-helper"
            items={filteredCommands.map(cmd => ({ id: cmd.id, label: "id" in cmd && (cmd as BuiltInCommand).id?.startsWith("__skill__") ? `✨ /${cmd.name}` : `/${cmd.name}`, description: "description" in cmd ? cmd.description : undefined }))}
            activeIndex={autocompleteIndex} onSelect={index => selectCommand(filteredCommands[index])} onHover={setAutocompleteIndex} />
        )}

        {/* Mention autocomplete */}
        {showMentionAutocomplete && (
          <Autocomplete classPrefix="gemini-helper" containerRef={mentionAutocompleteRef}
            items={filteredMentions.map(mention => ({ id: mention.value, label: mention.kind === "wikilink" ? `[[${mention.value}]]` : mention.value, description: mention.description, action: mention.kind !== "variable" ? (<button
                    className="gemini-helper-preview-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      void app.workspace.openLinkText(mention.value, "", true);
                      window.setTimeout(() => textareaRef.current?.focus(), 100);
                    }}
                    title={t("input.openFile")}
                  >
                    <Eye size={12} />
                  </button>) : undefined }))}
            activeIndex={mentionIndex} onSelect={index => selectMention(filteredMentions[index])} onHover={setMentionIndex} />
        )}

        <InputButtons
          classPrefix="gemini-helper"
          attach={{
            title: t("input.attach"),
            accept: getAllAcceptedTypes(),
            inputRef: fileInputRef,
            disabled: isLoading,
            onOpenPicker: () => fileInputRef.current?.click(),
            onSelect: (event) => {
              void handleFileSelect(event);
            },
          }}
        >

          <VaultToolControl<VaultToolMode>
            classPrefix="gemini-helper"
            containerRef={vaultToolMenuRef}
            title={t("input.vaultToolTitle")}
            open={showVaultToolMenu}
            onToggle={setShowVaultToolMenu}
            onOpen={onVaultToolMenuOpen}
            disabled={isLoading || isImageGenerationModel(model)}
            modes={VAULT_TOOL_MODES}
            mode={vaultToolMode}
            onModeChange={onVaultToolModeChange}
            lockedTo={vaultToolModeOnlyNone ? "none" : undefined}
            autoToolSelection={autoToolSelection && {
              ...autoToolSelection, label: t("input.autoToolSelection"), description: t("settings.chatRouting.desc"),
            }}
            writeApproval={writesAvailable ? {
              ...chatWriteApproval,
              app,
              onToggle: enabled => onWriteApprovalChange({ ...chatWriteApproval, enabled }),
              onChooseTarget: () => chooseWriteApprovalTarget(app, writeTargetFolders,
                target => onWriteApprovalChange({ ...chatWriteApproval, target })),
            } : undefined}
            historyLimit={{
              label: t("input.historyLimit"),
              value: maxPreviousMessages,
              onChange: onMaxPreviousMessagesChange,
            }}
            autoReadAloud={{
              label: t("input.autoReadAloud"),
              enabled: voiceChatSettings.autoReadAloud,
              onChange: onAutoReadAloudChange,
              rate: {
                label: t("input.readAloudRate"),
                value: clampReadAloudRate(voiceChatSettings.readAloudRate),
                min: MIN_READ_ALOUD_RATE,
                max: MAX_READ_ALOUD_RATE,
                step: 0.1,
                onChange: onReadAloudRateChange,
              },
            }}
          />
        </InputButtons>

        </>}
      composer={<Composer classPrefix="gemini-helper" textareaRef={textareaRef} onSelectionHover={onSelectionHover}
          textarea={{ value: input,
          onFocus: prefillSelection,
          onChange: handleInputChange,
          onPaste: handleImagePaste,
          onKeyDown: handleKeyDown,
          placeholder: isCompacting ? t("chat.compacting") : (Platform.isMobile ? t("input.placeholderMobile") : t("input.placeholder")),
          disabled: isCompacting }}
          isLoading={isLoading} isCompacting={isCompacting} compactingLabel={t("chat.compacting")}
          canSend={!!input.trim() || pendingAttachments.length > 0}
          voiceConversation={{
            available: voiceConversation.available,
            active: voiceConversation.active,
            label: t("input.voiceConversation"),
            onOpen: voiceConversation.open,
            onSubmit: handleVoiceSubmit,
            onEnd: voiceConversation.end,
            onInsert: insertDictation,
          }}
          voiceSubmit={{
            enabled: voiceChatSettings.submitOnPaste && !isLoading,
            phrase: voiceChatSettings.submitPhrase,
            onSubmit: handleVoiceSubmit,
          }}
          onSend={handleSubmit} onStop={onStop}
          sendLabel={t("input.send")} stopLabel={t("input.stop")}
          expand={Platform.isMobile ? { label: t("input.expand"), closeLabel: t("input.collapse") } : undefined}
          collapse={Platform.isMobile && !isLoading ? { collapsed: isCollapsed, onToggle: () => setIsCollapsed(!isCollapsed), label: isCollapsed ? t("input.expand") : t("input.collapse") } : undefined}
        />}
      footer={<>

      {isCollapsed && Platform.isMobile && (
        <CollapsedInput classPrefix="gemini-helper" label={t("input.expand")} onExpand={() => setIsCollapsed(false)} />
      )}

      {!isCollapsed && (
        <ModelRow classPrefix="gemini-helper">
          <ModelSelector models={availableModels} value={model} onChange={onModelChange} disabled={isLoading} />
          {reasoningEffortOptions.length > 0 && (
            <ModelDropdown
              classPrefix="gemini-helper"
              className="gemini-helper-effort-select"
              value={reasoningEffort}
              onChange={(value) => onReasoningEffortChange(value as ReasoningEffort)}
              disabled={isLoading}
              title={t("input.reasoningEffort")}
              options={reasoningEffortOptions.map((effort) => ({ value: effort, label: effort }))}
            />
          )}
          <SearchSelector
            classPrefix="gemini-helper"
            ownerDocument={activeDocument}
            disabled={isLoading}
            labels={{
              webSearch: t("input.webSearch"),
              rag: (name) => t("input.rag", { name }),
              ragNone: t("input.rag", { name: t("common.none") }),
              none: t("input.searchNone"),
            }}
            webSearch={{
              checked: webSearchEnabled,
              disabled: !allowWebSearch,
              // Keep the existing single-source search selection.
              combinable: false,
            }}
            rag={{
              settings: ragSettings,
              selected: selectedRagSetting,
              disabled: !ragEnabled || isImageGenerationModel(model) || model.toLowerCase().includes("gemma-4"),
            }}
            onChange={(selection) => {
              onWebSearchChange(selection.webSearch);
              if (!selection.webSearch) onRagSettingChange(selection.ragSetting);
            }}
          />
        </ModelRow>
      )}
      {!isCollapsed && (availableSkills.length > 0 || mcpServers.length > 0) && (
        <SkillSelector
          servers={mcpServers}
          onToggleServer={onMcpServerToggle}
          mcpDisabled={vaultToolModeOnlyNone || isImageGenerationModel(model)}
          skills={availableSkills}
          activeSkillPaths={activeSkillPaths}
          onToggleSkill={onToggleSkill}
          disabled={isLoading}
          app={app}
        />
      )}
      {!isCollapsed && (
        <KnowledgeSelector classPrefix="gemini-helper"
          bundles={okfBundles}
          activeBundleIds={activeOkfBundleIds}
          onToggleBundle={onToggleOkfBundle}
          disabled={isLoading}
        />
      )}
    </>}
    />
  );
});

export default InputArea;
