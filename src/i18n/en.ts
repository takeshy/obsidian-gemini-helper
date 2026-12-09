import type { SharedTranslationKey } from "obsidian-llm-hub-common/i18n";

// English translations (base language)
export const en = {
  "input.historyLimit": "Past messages to resend (0-99)",
  "live.settings": "Call settings",
  "live.showCall": "Show live conversation",
  "live.title": "Live conversation",
  "live.stop": "Stop",
  "live.switchHint": "Starting a call moves the conversation into this chat sidebar. Choose the live model independently of text chat. Stop before changing call settings; the transcript is kept.",
  "live.description": "Talk with Gemini by voice using your saved Google API key. Audio is sent directly to Google. API charges apply. The voice is AI generated.",
  "live.model": "Model",
  "live.voice": "Voice",
  "live.thinkingLevel": "Thinking level",
  "live.targetLanguage": "Translate into",
  "live.thinkingFast": "Minimal (fast)",
  "live.thinkingLow": "Low",
  "live.thinkingMedium": "Medium",
  "live.thinkingHigh": "High",
  "live.microphone": "Microphone",
  "live.audioOutput": "Audio output",
  "live.systemDefault": "System default",
  "live.deviceUnavailable": "Saved device (unavailable or permission needed)",
  "live.refreshDevices": "Allow microphone and refresh devices",
  "live.loadingDevices": "Loading devices…",
  "live.deviceHint": "Allow microphone access to list devices and their names. This briefly opens the microphone without sending audio. Stop the conversation to change devices. Selections are saved on this device.",
  "live.outputUnsupported": "Audio output selection is unavailable here. Use your system sound settings to choose the output.",
  "live.deviceError": "Could not load audio devices. Check microphone permission in your system settings and try again. {{error}}",
  "live.includeContext": "Use the current chat as conversation context",
  "live.fileAccess": "Read and search vault files (read-only)",
  "live.writeAccess": "Create and append to vault notes",
  "live.writingFile": "Writing to the vault…",
  "live.webSearch": "Web search (Google)",
  "live.webSearchHistory": "With web search enabled, the transcript is shown in the call and is not saved to chat history.",
  "live.speakerYou": "You",
  "live.speakerGemini": "Gemini",
  "live.noRag": "Do not use",
  "live.ragScope": "Semantic search uses the selected stores even when vault file access is off. Vault tool folder limits do not filter indexed results.",
  "live.ragNotRun": "Semantic search has not been called in this session.",
  "live.ragResults": "RAG search returned {{count}} results.",
  "live.ragFailed": "RAG search failed: {{error}}",
  "live.historySaved": "Speech appears in this chat as you talk and is saved to chat history. End the call to continue by text. Vault files are read-only and follow the configured allowed folders.",
  "live.historyDisabled": "Speech appears in this chat as you talk. Automatic chat history is disabled. End the call to continue by text. Vault files are read-only and follow the configured allowed folders.",
  "live.connecting": "Connecting…",
  "live.connected": "Connected",
  "live.stopped": "Stopped",
  "live.transcript": "Live transcript",
  "live.you": "You",
  "live.assistant": "Assistant",
  "live.start": "Start conversation",
  "live.returnToChat": "Return to chat",
  "live.mute": "Mute",
  "live.unmute": "Unmute",
  "live.end": "End conversation",
  "live.searchingRag": "Searching semantic stores…",
  "live.searchingFiles": "Searching files…",
  "live.readingFile": "Reading file…",

  "input.skillsAndMcp": "Skills & MCP",
  "input.filterAll": "All",
  "input.filterSkills": "Skills",
  "input.autoToolSelection": "Automatic tool selection",
  "settings.chatRouting": "Select tools and skills per message",
  "settings.chatRouting.desc": "Include your selected skills, MCP servers and OKF bundles on every turn. Send the message, recent context, attachment names, optional candidate descriptions and OKF indexes to the decision service to select additions for this reply. Web search, vault tools and semantic search follow your chat settings. Additional API charges may apply.",
  "settings.webSearch.google.desc": "Enabling Google Search in chat disables automatic saving for that conversation. You can still save it manually.",
  "settings.webSearch.disabled.desc": "Web search is disabled.",
  "settings.webSearch.tavily.desc": "Uses function calling with basic search and up to 5 results. Searches count toward the tool call limit.",
  "settings.webSearch.brave.desc": "Uses function calling with up to 5 results. Searches count toward the tool call limit.",

  "settings.webSearch.disabled": "Disabled",
  "settings.webSearch.mode.desc": "Choose Gemini Google Search, external web search, or disabled. Enabling Google Search in chat disables automatic saving for that conversation; you can still save it manually.",
  "settings.webSearch.external": "External web search",
  "settings.webSearch.externalProvider": "External provider",

  "settings.webSearch": "Web search",
  "settings.webSearch.provider": "Active provider",
  "settings.webSearch.desc": "Register both API keys and select one provider. Web search uses function calls and counts toward the tool call limit. Tavily uses basic search with up to 5 results.",
  "settings.webSearch.apiKey": "{{name}} API key",
  "settings.webSearch.apiKey.desc": "Stored in Obsidian SecretStorage on this device. Configure on each device.",

  // Settings - Headings
  "settings.externalSkills": "External skills",

  // Settings - API
  "settings.googleApiKey": "Google API key",
  "settings.googleApiKey.desc": "Your API key from AI.google" + ".dev. It is stored securely on this device and must be entered separately on each synced device.",
  "settings.googleApiKey.missingOnDevice": "A Google API key is configured for this vault, but is not stored on this device. Enter it in Gemini Helper settings to use Gemini here.",
  "settings.apiPlan": "API plan",
  "settings.apiPlan.desc": "Select the plan type for your API key (affects available models and search features)",
  "settings.apiPlan.paid": "Paid",
  "settings.apiPlan.free": "Free",

  // Settings - Workspace

  "settings.aiVaultToolAllowedFolders": "Folders AI can access automatically",
  "settings.aiVaultToolAllowedFolders.desc": "Optional: if there are directories you do not want the AI to read automatically, specify only the folders the AI may access.",
  "settings.aiVaultToolAllowedFolders.invalidPath": "Folders AI can access automatically must be vault-relative folders and cannot contain '.' or '..' segments.",
  "settings.aiVaultToolAllowedFolders.placeholder": "E.g., public, shared/docs",

  // Settings - External skills
  "settings.externalSkillsRepository": "Source repository",
  "settings.externalSkillsRepository.desc": "Skills are imported from the official repository {{repo}} and copied into the vault skills/ folder. Each skill must include a manifest.json.",
  "settings.externalSkills.retry": "Retry",
  "settings.externalSkills.loading": "Loading available skills…",
  "settings.externalSkills.loadFailed": "Failed to load skills: {{error}}",
  "settings.externalSkills.noSkills": "No compatible skills found in the official repository.",
  "settings.externalSkills.allInstalled": "All available skills are already installed.",
  "settings.externalSkills.install": "Install a skill",
  "settings.externalSkills.install.desc": "Select a skill from the official repository and install it.",
  "settings.externalSkills.installButton": "Install",
  "settings.externalSkills.installSkipped": "Could not install {{id}}: {{reason}}",
  "settings.externalSkills.installed": "Installed skills",
  "settings.externalSkills.noVersion": "No version",
  "settings.externalSkills.updateAvailable": "Update available",
  "settings.externalSkills.check": "Check for updates",
  "settings.externalSkills.upToDate": "Already up to date (v{{version}}).",
  "settings.externalSkills.notInCatalog": "This skill is not in the official repository.",
  "settings.externalSkills.updateConfirm": "Update {{name}} from v{{from}} to v{{to}}?",
  "settings.importSkills": "Import skills",
  "settings.importSkills.done": "Imported {{skills}} skill(s), {{files}} file(s)",
  "settings.importSkills.failed": "Failed to import skills: {{error}}",

  // Settings - Knowledge sources
  "settings.okfSources": "OKF",

  // Settings - Tool limits

  // Settings - Slash commands

  // Settings - Slash command modal

  // Settings - RAG

  // Settings - RAG Store
  "settings.storeMode": "Store mode",
  "settings.storeMode.desc": "Internal: sync your vault files. External: use an existing semantic search store.",
  "settings.storeModeInternal": "Internal (vault sync)",
  "settings.storeModeExternal": "External (existing store)",
  "settings.storeIds": "Semantic search store ids",
  "settings.storeIds.desc": "External semantic search store ids (one per line)",
  "settings.storeIds.placeholder": "E.g., fileSearchStores/xxx",
  "settings.storeCount": "Store count",
  "settings.storeCountDesc": "{{count}} store(s) configured",
  "settings.currentStoreId": "Current store ID",
  "settings.copyStoreId": "Copy store ID",
  "settings.storeIdCopied": "Store ID copied to clipboard",
  "settings.metadataFilter": "Metadata filter",
  "settings.metadataFilter.desc": "Optional metadata filter applied at query time, with internal sync metadata such as path, extension, basename, folder, modified, and size",
  "settings.metadataFilter.placeholder": "Filter by extension or folder",
  "settings.metadataFilter.help": "Show metadata filter syntax",
  "settings.metadataFilter.helpTitle": "Metadata filter syntax",
  "settings.metadataFilter.helpIntro": "Metadata filters limit file search results at query time. Use string comparisons, numeric comparisons, and and/or to combine conditions.",
  "settings.metadataFilter.helpKeys": "Available metadata",
  "settings.metadataFilter.helpKeyPath": "Vault-relative file path",
  "settings.metadataFilter.helpKeyExtension": "Lowercase file extension",
  "settings.metadataFilter.helpKeyBasename": "File name without extension",
  "settings.metadataFilter.helpKeyFolder": "Parent folder path",
  "settings.metadataFilter.helpKeyModified": "Modified time as unix epoch milliseconds",
  "settings.metadataFilter.helpKeySize": "File size in bytes",
  "settings.metadataFilter.helpExamples": "Examples",
  "settings.metadataFilter.helpNote": "The modified value uses millisecond timestamps. Convert dates to milliseconds before using them.",

  // Settings - Sync
  "settings.syncVault": "Sync vault",
  "settings.syncStatus": "{{count}} files indexed | Last sync: {{lastSync}}",
  "settings.syncing": "Syncing...",
  "settings.syncUploading": "Uploading",
  "settings.syncSkipping": "Skipping",
  "settings.syncDeleting": "Deleting",
  "settings.syncResult": "Sync: {{uploaded}} uploaded, {{skipped}} skipped, {{deleted}} deleted",
  "settings.resetSyncState": "Reset sync state",
  "settings.resetSyncState.desc": "Clear the local sync state. Next sync will re-upload all files.",
  "settings.resetSyncStateConfirm": "Are you sure you want to reset the sync state?",
  "settings.deleteStore": "Delete semantic search store",
  "settings.deleteStore.desc": "Delete the current semantic search store and all indexed data from the server",
  "settings.deleteStoreConfirm": "Are you sure you want to delete the semantic search store? This will remove all indexed data from the server. This cannot be undone.",
  "settings.storeDeleted": "Semantic search store deleted",
  "settings.deleteStoreFailed": "Failed to delete store: {{error}}",

  // Settings - RAG Files Modal
  "settings.viewFiles": "View files",
  "settings.ragFiles.title": "Files in {{name}}",
  "settings.ragFiles.searchPlaceholder": "Search files...",
  "settings.ragFiles.filterAll": "All",
  "settings.ragFiles.filterRegistered": "Registered",
  "settings.ragFiles.filterPending": "Pending",
  "settings.ragFiles.noFiles": "No files found",
  "settings.ragFiles.registered": "Registered",
  "settings.ragFiles.pending": "Pending",
  "settings.ragFiles.fileCount": "{{count}} files",

  // Common buttons
  "common.ok": "OK",
  "common.error": "Error: ",

  // RAG Setting Name Modal
  "modal.nameCannotBeEmpty": "Name cannot be empty",
  "modal.name": "Name",
  "modal.enterName": "Enter name",

  // Chat
  "chat.savedAsNote": "Saved as {{path}}",
  "chat.chatDeleted": "Chat deleted",
  "chat.rateLimitPaid": "This model may be rate limited. Please try a different model until tomorrow.",
  "chat.extendToolLimitTitle": "Extend tool call limit?",
  "chat.extendToolLimitMessage": "The assistant has {{remaining}} tool calls remaining ({{used}}/{{currentLimit}} used). Add more calls for this response?",
  "chat.extendToolLimitInput": "Additional tool calls",
  "chat.extendToolLimitConfirm": "Add calls",
  "chat.errorOccurred": "Sorry, an error occurred: {{message}}",
  "chat.unknownError": "Unknown error",
  "chat.helpTitle": "Gemini Helper help",
  "chat.helpDescription": "Enable the built-in help knowledge bundle and ask about Gemini Helper features, settings, workflows, search, dashboards, and troubleshooting.",
  "chat.askGeminiHelperHelp": "Ask about Gemini Helper",
  "chat.helpQuestionDraft": "What can Gemini Helper do?",
  "chat.yesterday": "Yesterday",

  // InputArea
  "okf.builtinHelpDescription": "Built-in Gemini Helper feature reference",
  "input.knowledgeLabel": "Knowledge sources",

  // MessageBubble
  "message.gemini": "Gemini",
  // Diff viewer

  // Tool display labels

  // Workflow Panel - Node Types
  "workflow.nodeType.ragSync": "Rag sync",

  // Workflow Panel - UI Strings

  // Common - Edit

  // Edit Confirmation Modal

  // Value Prompt Modal

  // Dialog Prompt Modal (titles passed dynamically)

  // Edit History

  // Workflow Modals

  // Edit History Modal

  // Diff Modal

  // Edit History Buttons

  // Status bar

  // Commands

  // Workflow Selector Modal

  // Errors

  // Encryption
  "settings.encryption": "Encryption",
  "settings.encryptChatHistory": "Encrypt AI chat history",
  "settings.encryptChatHistory.desc": "Encrypt AI chat history files. Requires password to view content.",
  "settings.encryptWorkflowHistory": "Encrypt workflow execution logs",
  "settings.encryptWorkflowHistory.desc": "Encrypt workflow execution log files. Requires password to view content.",
  "settings.encryptionSetup": "Setup encryption",
  "settings.encryptionSetup.desc": "Generate encryption keys. You can encrypt without password, but need password to decrypt.",
  "settings.encryptionSetupBtn": "Setup encryption keys",
  "settings.encryptionPassword": "Encryption password",
  "settings.encryptionPassword.desc": "Password to protect private key. Required for decryption.",
  "settings.encryptionPassword.placeholder": "Enter password",
  "settings.encryptionConfirmPassword": "Confirm password",
  "settings.encryptionConfirmPassword.placeholder": "Confirm password",
  "settings.encryptionPasswordMismatch": "Passwords do not match",
  "settings.encryptionSetupSuccess": "Encryption keys generated successfully",
  "settings.encryptionSetupFailed": "Failed to setup encryption: {{error}}",
  "settings.encryptionConfigured": "Encryption configured",
  "settings.encryptionConfigured.desc": "Encryption keys are set up. Choose which logs to encrypt below.",
  "settings.encryptionResetKeys": "Reset encryption keys",
  "settings.encryptionResetKeys.desc": "Generate new encryption keys. Previous encrypted chats will not be readable.",
  "settings.encryptionResetKeysConfirm": "Reset encryption keys? All previously encrypted chat history will become unreadable.",
  "settings.encryptionKeysReset": "Encryption keys have been reset",

  // Decryption
  "chat.encryptedChat": "Encrypted chat",
  "chat.decryptFailed": "Decryption failed. Check your password.",
  "chat.decrypted": "Decrypted successfully",

  // Workflow Generation Modal

  // Workflow Preview Modal

  // Workflow Confirm Modal

  // Execution History Select Modal

  // Workflow Execution Modal

  // CryptView - File Encryption

  // Skills Settings

  // Skills UI

  // MCP Server Settings

  // Input - MCP tool hint

  // HTML Preview Modal

  // AI Workflow Modal
  "aiWorkflow.pastePlaceholder": "Paste the markdown (with ```workflow blocks) or YAML from Claude, GPT, etc...",

  // Edit History Modal

  // Node Editor Modal
  "nodeEditor.ragSetting": "Rag setting",
  "nodeEditor.ragSetting.select": "Select rag setting",

  // MCP Apps

  // Langfuse settings

  // Dashboard
};

/** This plugin's own keys, plus everything the shared package defines. */
export type TranslationKey = keyof typeof en | SharedTranslationKey;
