# Gemini Helper for Obsidian

[![DeepWiki](https://img.shields.io/badge/DeepWiki-takeshy%2Fobsidian--gemini--helper-blue.svg?logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTQgMTloMTZhMiAyIDAgMCAwIDItMlY3YTIgMiAwIDAgMC0yLTJINWEyIDIgMCAwIDAtMiAydjEyYTIgMiAwIDAgMSAyLTJ6Ii8+PHBhdGggZD0iTTkgMTV2LTQiLz48cGF0aCBkPSJNMTIgMTV2LTIiLz48cGF0aCBkPSJNMTUgMTV2LTQiLz48L3N2Zz4=)](https://deepwiki.com/takeshy/obsidian-gemini-helper)

**Free and open-source** AI assistant for Obsidian with **Chat**, **Workflow Automation**, and **RAG** powered by Google Gemini.

> **This plugin is completely free.** You only need a Google Gemini API key (free or paid) from [ai.google.dev](https://ai.google.dev).

## Highlights

- **AI Chat** - Streaming responses, file attachments, vault operations, slash commands
- **Usage Tracking** - Shows approximate API tokens and cost for each chat and workflow run
- **Agent Skills** - Reusable skills extend the chat; Obsidian Markdown, Canvas, and Bases are built in, while Dashboard Hub contributes its matching Dashboard skill dynamically
- **External Skills** - Install versioned skills from the official `takeshy/llm-hub-skills` repository
- **Workflow Builder** - Automate multi-step tasks with visual node editor and 26 node types
- **MCP Support** - Use MCP tools in workflows and render MCP UI resources inside Obsidian
- **RAG** - Retrieval-Augmented Generation for intelligent search across your vault
- **OKF Knowledge Sources** - Add Open Knowledge Format bundles with on-demand document loading
- **[Ontologies](#ontologies)** - Check rules in chat or run saved tests locally, with or without an OKF bundle
- **AI Folder Access** - Limit which folders AI can read automatically when you do not want whole-vault access
- **Encryption** - Encrypt chat history and workflow logs
- **Edit History** - Track and restore AI-made changes with diff view
- **Dashboard Hub Integration** - Supply Gemini models, Chat, Base generation, text rewriting, and Workflow execution to the separate [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) plugin
- **Discussion Hub Integration** - Use Gemini Helper's configured text models in shared multi-model conversations provided by [Discussion Hub](https://github.com/takeshy/obsidian-discussion-hub)

![Chat Interface](docs/images/chat.png)

## API Key

This plugin requires a Google Gemini API key. You can choose between:

| Feature | Free API Key | Paid API Key |
|---------|--------------|--------------|
| Basic chat | ✅ | ✅ |
| Vault operations | ✅ | ✅ |
| Web Search | ✅ | ✅ |
| RAG | ✅ (limited) | ✅ |
| Workflow | ✅ | ✅ |
| Image Generation | ❌ | ✅ |
| Models | Helium, Flash, Gemma | Helium, Neon, Carbon, Flash, Gemma, Image |
| Cost | **Free** | Pay per use |

### Free API Key Tips

- **Rate limits** are per-model and reset daily. Switch models to continue working.
- **RAG sync** is limited. Run "Sync Vault" daily - already uploaded files are skipped.

---

# AI Chat

The AI Chat feature provides an interactive conversation interface with Google Gemini, integrated with your Obsidian vault.

![Image Generation in Chat](docs/images/chat_image.png)

## Opening Chat
- Click Gemini icon in ribbon
- Command: "Gemini Helper: Open chat"
- Toggle: "Gemini Helper: Toggle chat / editor"

## Chat Controls
- **Enter** - Send message
- **Shift+Enter** - New line
- **Stop button** - Stop generation
- **+ button** - New chat
- **History button** - Load previous chats
- **Expand / shrink button** - Toggle the sidebar between its normal width and a wider reading layout
- **Save as note button** - Export the current conversation as Markdown to the configured manual save folder. Re-saving to the same folder updates the exported note with the current conversation

## Voice Input and Read-Aloud

**Gemini Live** — Click the microphone in the chat header to start a real-time voice conversation using your saved Google API key. Choose Gemini 4 Live or Gemini 3.8 Live and a voice independently of the text chat model. You can interrupt, mute, stop and restart, and optionally use recent chat context, Vault reading, optional Markdown note writing, and a selected Gemini File Search setting. Finishing adds the transcript to the same chat and follows your history/encryption settings. Audio goes directly to Google; raw audio is not saved. API charges apply. No speech-popup installation is needed. See [Live voice conversation](docs/okf/gemini-helper-help/features/live-conversation.md).

![Gemini Live conversation with voice controls and transcript](docs/images/live-conversation.png)

**Read answers aloud** — Turn on *Read responses aloud* in the Vault tool menu. While it is on, a chip above the input says so and its ✕ switches it off. Each assistant bubble also has a speaker button to read that answer on demand, or stop one mid-sentence. Reading speed is adjustable right under the switch, and in Settings → Chat (0.5x to 5x; how fast a voice actually goes varies by voice - Windows voices typically stop speeding up past about 4x). While reading is on, the system prompt asks the model for a short spoken answer instead of Markdown, headings, lists, code or URLs.

**Send dictated text** — Turn on *Send dictated text automatically* in Settings to submit when pasted or dictated text ends with the send phrase (`send it` in English, editable per language). It works with OS dictation, Aqua Voice and similar tools.

**Voice conversation** — Install [speech-popup](https://github.com/takeshy/speech-popup) and a microphone button appears above the send button. It always just opens the popup, so a popup you closed is one click away. While a conversation runs:

- Speak, then send from the popup. speech-popup marks what it pastes with `⟦voice-chat⟧` (`show --append`), so the chat submits it as your message; an ordinary clipboard paste is left in the composer, and so is one that arrives while an answer is still being generated.
- The answer is read aloud (turned on with the conversation), and the popup reopens about 2.5 seconds after the reading stops, so your own speech is not recorded back.
- Turning read-aloud off with its chip keeps the conversation going: the popup still reopens after each answer, silently.
- **To finish**: say the send phrase without dictating anything else (`I'm done speaking` by default). speech-popup closes as it always does, the chat receives an empty turn and reads it as "I'm done", so nothing has to be clicked. Pressing Enter on an empty popup, the ✕ on the voice conversation chip, and opening another chat end it too.
- Finishing leaves the popup open. What it pastes afterwards keeps its words and loses the marker: the text lands in the composer without being sent, which is how you dictate a long message in several parts and send it yourself.
- If Obsidian's PATH does not find the app, set the full path in Settings → Chat → *speech-popup command*. Failures are reported with the command and its own error.
- On Flatpak Obsidian, allow the host portal once with `flatpak override --user --talk-name=org.freedesktop.Flatpak md.obsidian.Obsidian`, then set the binary's full host path (for example `/home/you/.local/bin/speech-popup`) as the command above; the plugin sends its commands through `flatpak-spawn --host`. Snap has no equivalent portal - use the AppImage or the Flatpak.

[Watch the voice conversation demo on YouTube](https://www.youtube.com/watch?v=w8uyateB-0s)

## Live Voice Conversation

Save your Google API key. The **microphone in the chat header** opens **Call settings**, where you can choose a Live model, voice, microphone, and audio output.

### Run a chat skill by voice

1. Select the skill in chat before opening **Call settings**.
2. Turn on **Use current chat settings**. Check the chat model, Vault permissions, auto-approval target, and active skills. The summary also shows enabled MCP servers and search settings.
3. Click **Start conversation** and ask for the workflow. For the setup below, say “Run the kobun skill’s workflow.”

<img src="docs/images/gemini_live.png" width="600" alt="Gemini Live with Use current chat settings enabled, auto-approval for work/, and the kobun skill active">

In this example, `gemini-4-live` handles the conversation and the selected chat model runs the `kobun` workflow using chat’s tools and approval settings. The auto-approval target is `work/`. The models share recent history, and chat sends the text result back to Live. Both models may incur charges.

**Show workflow progress** is off by default for each Live call. Turn it on to see the progress window when a skill runs a workflow. Required prompts and approvals still appear, and workflow history is saved either way.

### Configure Live separately

Leave **Use current chat settings** off to choose **Chat context**, Vault reading and writing, File Search (RAG), and Web search independently. **Chat context** shares recent messages only. To use chat skills or MCP servers, turn on **Use current chat settings**.

Web search is off by default. Choose Google Search, Tavily, or Brave Search for the call. Tavily and Brave use their saved keys from Settings → Web search. With Google Search, the transcript and search suggestions stay in the call.

Enable **Write vault notes** to set auto-approval and choose its target. Chat and Live share these settings. Within the allowed Vault folders, writes outside the auto-approved target open the chat diff dialog, where you can apply, request changes, or cancel.

### During a call

**Start conversation** closes setup and shows the transcript in the chat sidebar. Use **Mute**, **Stop**, and **End conversation** below the messages. While stopped, open **Call settings** to change devices, model, voice, or tools before restarting.

**Gemini 4 Live** offers fast responses by default and low, medium, or high reasoning.

The call continues while you edit notes, hide the sidebar, or switch to Workflow. Use the Obsidian status bar to return or stop. End the call to continue by text with your draft preserved. History checkpoints and the final transcript follow existing encryption and automatic-save settings, including Google Web search restrictions. Finish the call before starting or loading another chat. Live does not require speech-popup; API charges apply, and the voice is AI generated.

## Slash Commands

Create reusable prompt templates triggered by `/`:

- Define templates with `{selection}` (selected text) and `{content}` (active note)
- Optional model and search override per command
- Type `/` to see available commands

**Default:** `/infographic` - Converts content to HTML infographic

![Infographic Example](docs/images/chat_infographic.png)

## @ Mentions

Reference files and variables by typing `@`:

- `{selection}` - Selected text
- `{content}` - Active note content
- Vault notes and PDFs - Browse and insert as `[[vault-relative/path]]`

Select text in a note and focus an empty chat input to insert `{selection}` automatically. Type your request after it, or delete it to leave the selection out. Hover over the highlighted `{selection}` to preview the first 48 characters of the selected text.

> [!NOTE]
> **How `{selection}` and `{content}` work:** When you switch from Markdown View to Chat View, the selection would normally be cleared due to focus change. To preserve your selection, the plugin captures it when switching views and highlights the selected area with a background color in the Markdown View. The `{selection}` option only appears in @ suggestions when text was selected.
>
> Both `{selection}` and `{content}` are intentionally **not expanded** in the input area—since the chat input is compact, expanding long text would make typing difficult. The content is expanded when you send the message, which you can verify by checking your sent message in the chat.

> [!NOTE]
> Selecting a file with `@` inserts a visible wikilink. Sent chat messages retain the original references, including paths with spaces and multiple files. Only the model request adds type and byte size beside each tool-readable reference; file contents and reading instructions are not added to the displayed message. You can also type `[[Note]]`, `[[folder/Note.md]]`, or `@folder/Note.md` (full vault-relative path). On send, references are resolved to exact paths, with file type and byte size taken from vault metadata without reading the body. With Vault tools enabled, the model is instructed to fetch contents using `read_note`; this requires tool calling support. Avoiding automatic full-file expansion prevents large files from consuming excessive tokens and keeps chat history readable instead of filling messages with long file contents. The model can read text by line range (`startLine` / `endLine`) or PDFs by page range (`startPage` / `endPage`). When Vault tools are disabled or an image generation model is selected, the text is included directly instead. Explicit references outside the allowed vault tool folders are also inlined. References do not appear as attachment chips. Use the attachment button to supply content directly regardless of Vault tool settings.

`read_note` accepts inclusive, 1-based `startLine` / `endLine` ranges for text files, for example `{"fileName":"Notes/Large Note.md","startLine":100,"endLine":150}`. Results include the selected range and total line count so the model can request additional lines as needed. Omitting `startLine` starts at line 1; omitting `endLine` reads to the end. Omitting both preserves full-text reads subject to the configured note character limit. PDFs use `startPage` / `endPage`; line and page ranges cannot be combined.

## File Attachments

Attach files directly: Images (PNG, JPEG, GIF, WebP), PDFs, Text files, Audio (MP3, WAV, FLAC, AAC, Opus, OGG), Video (MP4, WebM, MOV, AVI, MKV)

Attaching a file or pasting an image inserts a reference such as `[Image 1]`, `[PDF 1]` or `[File 1]` at the cursor. For example, ask `Compare [Image 1] with [Image 2]`. Select an attachment chip to insert its reference again. Removing the chip also removes its references from the draft.

Gemini can use an earlier PDF or image through its conversation ID. When the plugin resends local history, it includes attachments from the messages within the replay limit.

**Past messages to resend (0-99)** sets how many earlier messages the plugin includes when sending local history. At **0**, Gemini receives only the current message and its attachments, without a previous interaction ID. At **1–99**, Gemini Interactions uses the latest assistant response’s ID when available, even if the conversation exceeds the selected count. This also applies when a turn uses automatic tool and skill selection or native Google Search has disabled local autosave for the chat.

## Function Calling (Vault Operations)

The AI can interact with your vault using these tools:

| Tool | Description |
|------|-------------|
| `read_note` | Read note content |
| `create_note` | Create new notes |
| `propose_edit` | Edit with confirmation dialog |
| `propose_delete` | Delete with confirmation dialog |
| `bulk_propose_edit` | Bulk edit multiple files with selection dialog |
| `bulk_propose_delete` | Bulk delete multiple files with selection dialog |
| `search_notes` | Search vault by name or content |
| `list_notes` | List notes in folder |
| `rename_note` | Rename/move notes |
| `create_folder` | Create new folders |
| `list_folders` | List folders in vault |
| `get_active_note_info` | Get info about active note |
| `get_rag_sync_status` | Check RAG sync status |
| `bulk_propose_rename` | Bulk rename multiple files with selection dialog |

### Vault Tool Mode

Click the database icon beside the chat input to choose which Vault tools the AI can use.

| Mode | Description | Tools Available |
|------|-------------|-----------------|
| **Vault: All** | Full vault access | All tools |
| **Vault: No discovery** | Exclude search tools | All except `search_notes`, `list_notes` |
| **Vault: Read only** | Prevent changes to notes and folders | Search and read |
| **Vault: Off** | No vault access | None |

Chat remembers the last mode you chose in the Vault menu across new chats, model changes, reopening the view, and Obsidian restarts. The initial mode is **All**. Model restrictions and slash commands only override your choice temporarily.

Turn on **Auto-approve note creation and edits** in that menu to skip write confirmations in chat. The initial target, **Any**, covers all locations allowed by the Vault tools. Select a file to limit approval to that file, or a folder to include its subfolders. The input shows the active target, and the selection carries over to the next chat. Deleting, moving, and renaming notes still require confirmation.

Turn off **Open file after applying** in the Vault tools menu to keep your current note in view during AI edits. The edit confirmation dialog shares this setting. It defaults to on.

<img src="docs/images/vault.png" width="492" alt="Vault access modes and automatic tool selection in chat">

**When to use each mode:**

- **Vault: All** - Default mode for general use. The AI can read, write, and search your vault.
- **Vault: No discovery** - Use when you want to search only with RAG, or when you already know the target file. This avoids redundant vault searches, saving tokens and improving response time.
- **Vault: Off** - Use when you don't need vault access at all.

> **Note:** Select either RAG or Web Search. Both can be combined with Vault tools and MCP.

### Web Search

In **Settings → Web search**, select **Gemini Google Search**, **Tavily**, **Brave Search**, or **Disabled**. **Gemini Google Search** is the default. Existing external-provider selections and explicitly disabled settings are preserved. Only the selected provider's settings are displayed. Existing Tavily/Brave Search keys, their selected external provider, and quota displays are retained when switching modes.

With **Settings → Chat → Select tools and skills per message** enabled, Gemini Decision 2 checks each text message before the main model runs. Web search, Vault tools and RAG search follow your chat selections on every turn. Gemini Decision 2 keeps every skill, MCP server and OKF bundle you select, including a skill invoked with a slash command. For each message it can add other available skills, configured MCP servers and OKF bundles, and offer JavaScript execution or workflow specification lookup. It sends the indexes of optional OKF bundles to the decision service. Additions apply only to that reply. With a configured decision service, you can also toggle **Automatic tool selection** in the Vault tool menu. Helium, Neon and Carbon support built-in Google Search. When per-message selection is on, the first message sent with Google Search enabled asks for confirmation before switching the conversation to manual saving. The option is off by default. If the decision service is unavailable, Chat uses the enabled selections.

With per-message selection off, enabling Google Search in Chat asks for confirmation. Approval disables automatic saving for the entire conversation, even if no search is executed. Turning search off or switching providers does not restore automatic saving. A persistent notice remains above the messages; use the header's **Save conversation** button to save a complete snapshot explicitly. Restricted manual saves keep the restriction when reopened and exclude Search Suggestions and opaque search metadata. Manual saves follow **Settings → Chat → Manual chat save folder**, or the vault root when blank. Existing automatic history files remain untouched, including when saving manually. A new conversation starts without the restriction.

Google Search Suggestions are displayed from the original API HTML in a sandbox, separately from source badges. Both GenerateContent and Interactions are supported. A grounded answer without the required display data is not shown. Google Search is limited to the consented Chat view; choose external search for text-only Workflow/Dashboard integrations.

External search uses the selected Tavily or Brave Search function tool and preserves normal automatic history. Tavily uses basic search and both return up to five results. External image-reference retrieval uses a text model with up to three searches; its extra token usage is included in the reported total.

Web search usage: the selected external provider has a usage row below its API key in Settings → Web search. Tavily fetches plan, API-key and pay-as-you-go credits only when **Show remaining credits** is clicked. Brave displays the last observed request quota and timestamp from real searches, without sending an extra search. Values are kept in memory, isolated by API key; they are cleared on plugin reload. Brave quota is a request allowance, not a monetary balance.

#### Free search allowances and costs

External search providers offer monthly free allowances (checked October 26, 2026):

| Provider | Monthly free allowance | Notes |
| --- | --- | --- |
| [Tavily](https://docs.tavily.com/documentation/api-credits) | **1,000 credits** | No credit card required. This plugin uses basic search at 1 credit per search request, equivalent to 1,000 searches if used only for basic search. |
| [Brave Search](https://brave.com/search/api/) | **$5 in Search plan credits**, equivalent to **1,000 search requests** at the current rate | Credit card registration is required. See the [Brave billing FAQ](https://api-dashboard.search.brave.com/documentation/resources/help-feedback) for free-credit and spending settings. |

**In the developer's own usage, some individual questions with Gemini Web Search enabled cost ¥20 or more.** Costs vary with the model, search activity, token usage and exchange rate.

See [Web search and chat storage](docs/web-search-storage.md) for the policy, metadata handling and release-time checks.

#### Google Search terms and storage

Google Search Grounding has additional rules beyond ordinary Gemini responses. The [Gemini API terms — Grounding with Google Search](https://ai.google.dev/gemini-api/terms#grounding-with-google-search) include these requirements (checked October 26, 2026):

- Display grounded answers with their associated Search Suggestions. Google restricts modifications and interference with answers, suggestions and destination links; ordinary source badges are not a substitute.
- Copying and storage are restricted. Exceptions include grounded-result text retained for up to **two years** for specified purposes, such as letting users view their chat history. This is not blanket permission for permanent PKM storage or reuse.
- Users may save individual displayed grounded results, subject to restrictions on automated collection and database creation.
- Google retains grounding prompts, supplied context and output for **30 days** for grounding-related purposes, including debugging/testing. This is separate from local note storage.

Gemini Helper therefore disables automatic saving after approval and requires explicit manual saves. The plugin does not automatically delete notes after two years; consult the current terms when retaining or reusing grounded content. See Google's [grounding documentation](https://ai.google.dev/gemini-api/docs/google-search) for API and display details.

### AI Folder Access

In **Settings → Workspace → Folders AI can access automatically**, you can optionally choose which folders the AI may read automatically. Use this when there are directories you do not want the AI to read unless you explicitly attach or reference files.

- Leave empty to allow the AI to access the whole vault through automatic vault operations
- Enter vault-relative folders such as `Public` or `Shared/Docs`, separated by commas
- Root folder access is not specified with `/`, `.`, or an empty path. Empty means no folder restriction, which allows the whole vault
- `.` and `..` path segments are rejected
- This setting limits automatic vault operations in Chat and AI command workflows. It does not limit RAG retrieval, manual file attachments, MCP tools, scripts, or direct workflow note nodes
- For files the AI should never read, use Encryption instead of relying only on folder scope

## Safe Editing

When AI uses `propose_edit`:
1. A confirmation dialog shows the proposed changes
2. Click **Apply** to write changes to the file
3. Click **Discard** to cancel without modifying the file

> Changes are NOT written until you confirm.

## Edit History

Track and restore changes made to your notes:

- **Automatic tracking** - All AI edits (chat, workflow) and manual changes are recorded
- **File menu access** - Right-click on a markdown file to access:
  - **Snapshot** - Save current state as a snapshot
  - **History** - Open edit history modal

- **Command palette** - Also available via "Show edit history" command
- **Diff view** - See exactly what changed with color-coded additions/deletions
- **Restore** - Revert to any previous version with one click
- **Copy** - Save a historical version as a new file (default name: `{filename}_{datetime}.md`)
- **Resizable modal** - Drag to move, resize from corners

**Diff display:**
- `+` lines existed in the older version
- `-` lines were added in the newer version

**How it works:**

Edit history uses a snapshot-based approach:

1. **Snapshot creation** - When a file is first opened or modified by AI, a snapshot of its content is saved
2. **Diff recording** - When the file is modified, the difference between the new content and the snapshot is recorded as a history entry
3. **Snapshot update** - The snapshot is updated to the new content after each modification
4. **Restore** - To restore to a previous version, diffs are applied in reverse from the snapshot

**When history is recorded:**
- AI chat edits (`propose_edit` tool)
- Workflow note modifications (`note` node)
- Manual saves via command
- Auto-detection when file differs from snapshot on open

**Storage:** Edit history is stored in memory and cleared on Obsidian restart. Obsidian's built-in file recovery covers persistent version tracking.

![Edit History Modal](docs/images/edit_history.png)

## RAG

Retrieval-Augmented Generation for intelligent vault search:

- **Supported files** - Markdown, HTML (`html`, `htm`), plain text (`txt`), PDF, Office documents (Doc, Docx, XLS, XLSX, PPTX)
- **Internal mode** - Sync vault files to Google File Search
- **External mode** - Use existing store IDs
- **Incremental sync** - Only upload changed files
- **Target folders** - Specify folders to include
- **Exclude patterns** - Regex patterns to exclude files

![RAG Settings](docs/images/setting_rag.png)

## MCP Servers

MCP (Model Context Protocol) servers provide additional tools that extend the AI's capabilities beyond vault operations.

**Setup:**

1. Open plugin settings → **MCP Servers** section
2. Click **Add server**
3. Enter server name and URL
4. Configure optional headers (JSON format) for authentication
5. Click **Test connection** to verify and retrieve available tools
6. Save the server configuration

> **Note:** Test connection is required before saving. This ensures the server is reachable and displays available tools.

![MCP Server Settings](docs/images/setting_mcp.png)

**Using MCP tools:**

- **In Chat:** Click **+** in the row with the sparkles icon to select skills and MCP servers. Filter the list by **All**, **Skills** or **MCP**. Changing the filter preserves your selections. Images returned by MCP tools appear in the chat as soon as they arrive and remain in saved chat history. With a vision-capable model, chat can analyze images returned by an MCP tool in the same turn.
- **In Workflows:** Set `saveImageTo: photo` on the HTTP `mcp` node and `attachments: photo` on the next `command` node to send the returned images to a vision model. Use `saveTo` for the returned text. To save files directly to the vault, set `saveFileTo: files` on the MCP node, followed by a `file-save` node with `source: files` and `path: Exports/`. This also reads resource links through the same MCP server.

<img src="docs/images/mcp_skills.png" width="498" alt="Skill and MCP selector with a search field and type filters">

**Tool hints:** After successful connection test, available tool names are saved and displayed in both settings and chat UI for easy reference.

### Agent Plugins

Gemini Helper supports [Agent Plugins v1.0.0](https://agent-plugins.org/) from public GitHub repositories. Open **Settings → Agent plugins**, enter `owner/repository` or a GitHub URL, then preview and install the package. Packages are pinned to the reviewed commit and stored under `.gemini-helper/agent-plugins/`; plugin data is kept separately under `.gemini-helper/agent-plugin-data/`.

Installed plugin skills appear in the chat skill selector as `<plugin>.<skill>`. A plugin's tested Streamable HTTP MCP servers remain disabled by default and are enabled automatically only for a chat turn where a skill from that enabled plugin is active. Gemini Helper does not execute Agent Plugin stdio servers.

### MCP Apps (Interactive UI)

Some MCP tools return interactive UI that allows you to interact with the tool results visually. This feature is based on the [MCP Apps specification](https://github.com/anthropics/anthropic-cookbook/tree/main/misc/mcp_apps).

**How it works:**

- When an MCP tool returns a `ui://` resource URI in its response metadata, the plugin fetches and renders the HTML content
- The UI is displayed in a sandboxed iframe for security (`sandbox="allow-scripts allow-forms"`)
- Interactive apps can call additional MCP tools and update context through a JSON-RPC bridge
- Apps initialize through the MCP Apps `ui/initialize` handshake and receive results through `ui/notifications/tool-result`
- Declared CSP resource and connection domains are enforced by the host; HTTPS scripts and styles are materialized by the host for Electron `srcdoc` compatibility

**In Chat:**
- MCP Apps appear inline in assistant messages with an expand/collapse button
- Click ⊕ to expand the app to full screen, ⊖ to collapse

**In Workflows:**
- MCP Apps are displayed in a modal dialog during workflow execution
- The workflow pauses to allow user interaction, then continues when the modal is closed

> **Security:** All MCP App content runs in a sandboxed iframe with restricted permissions. The iframe cannot access the parent page's DOM, cookies, or local storage. Only `allow-scripts` and `allow-forms` are enabled.

## Agent Skills

Extend the AI with custom instructions, reference materials, and executable workflows. Skills follow the industry-standard agent skills pattern (e.g., [OpenAI Codex](https://github.com/openai/codex) `.codex/skills/`).

- **Built-in skills** - Obsidian-specific knowledge (Markdown, Canvas, Bases) included out of the box. Based on [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills)
- **Custom instructions** - Define domain-specific behavior via `SKILL.md` files
- **Reference materials** - Include style guides, templates, and checklists in `references/`
- **Workflow integration** - Skills can expose workflows as function calling tools
- **External skills** - Install compatible skills from the official `takeshy/llm-hub-skills` repository
- **Agent Plugins** - Install portable Agent Plugins from public GitHub repositories, including namespaced skills and supported MCP servers
- **Slash command** - Type `/folder-name` to instantly invoke a skill and send
- **Selective activation** - Choose which skills are active per conversation
- **Context-aware skill suggestions** - When a Markdown, Dashboard, Canvas, or Base file is open, the empty chat offers the matching skill for editing it; nothing is switched on automatically. The Dashboard skill is available when Dashboard Hub is enabled
- **Clickable skill chips** - Active skill chips in the input area and on assistant messages are clickable and jump to the matching `SKILL.md` (built-in skills are shown as static labels)
- **Workflow error recovery** - If a skill workflow fails during a chat, the failing tool call shows an **Open workflow** button that opens the file *and* switches the Gemini view to the Workflow / skill tab so you can immediately edit and re-run

Create skills the same way as workflows — select **+ New (AI)**, check **"Create as agent skill"**, and describe what you want. The AI generates both the `SKILL.md` instructions and the workflow. To edit an existing skill, open its `SKILL.md` and click **Modify skill with AI** in the Workflow / skill tab — the AI updates both the instructions body and the referenced workflow together.

![External Skills Settings](docs/images/external_skill.png)

External skills are imported from the official repository and copied into your vault `skills/` folder. The settings panel shows installable skills, installed versions, and per-skill update checks. Imported skills use the same selector, slash commands, references, and workflow execution as vault-authored skills.

Agent Plugin skills are installed as commit-pinned packages under `.gemini-helper/agent-plugins/`. They are namespaced by plugin name, loaded directly from the hidden package folder, and can activate tested plugin-managed Streamable HTTP MCP servers for the current chat turn.

> **For setup instructions and examples, ask Gemini Helper chat. The built-in OKF knowledge source contains the current Agent Skills reference.**

## OKF Knowledge Sources

Gemini Helper can read Open Knowledge Format (OKF) bundles as chat knowledge. Enable **OKF** in **Settings → Knowledge sources**, then place bundles in the same **Knowledge folder** you use for ontologies.

![OKF Settings](docs/images/okf.png)

OKF is best for curated domain context: concepts, metrics, datasets, glossaries, and playbooks. Gemini Helper injects each active bundle's index and loads referenced documents on demand, while skills remain the place for reusable behavior, references, and executable workflows.

Gemini Helper also ships a built-in OKF bundle about its own features. Chat can use this built-in knowledge to answer questions about plugin setup, chat tools, skills, workflows, RAG, OKF, MCP, security, and troubleshooting without requiring a separate OKF directory.

![OKF Sample](docs/images/okf_sample.png)

> **For OKF structure and limits, ask Gemini Helper chat or browse the English OKF bundle in [`docs/okf/gemini-helper-help/`](docs/okf/gemini-helper-help/index.md).**

## Ontologies

An ontology defines concepts and the rules that connect them. In the [member discount sample](docs/examples/member-discount.md), an order qualifies if it totals at least ¥3,000 and the buyer has an active membership and at least five purchases.

**Try the sample without AI**

1. Download the raw Markdown file from the link above and save it in the **Knowledge folder** (default `Knowledge/`) or a subfolder. Keep its `type: Ontology` frontmatter. The same folder is used for OKF bundles. You can select ontologies even with OKF disabled.
2. Click **+** next to **Knowledge** in chat, choose **Ontologies**, and select **Member discount**. You can select multiple notes.
3. Click the selected name below the chat input. The diagram shows the OWL rules in the note’s JSON-LD block (`jsonld`). Use **Edit comments** to add a note (`rdfs:comment`) to the whole ontology or to any concept. Comments do not affect the verdict.

<img src="docs/images/ontology-graph.png" alt="The discount rule links an eligible order to a preferred member and shows both sets of conditions" width="544">

The dialog automatically runs the tests (`individuals`) and compares them with the expected results (`expected`) on your device. All five checks in the sample match. Each `json` test block is independent, so cases can reuse IDs.

<img src="docs/images/ontology-tests.png" alt="Five matching results, including an ineligible order and an order with missing information" width="544">

Select the **Preferred member** row for `ren` to see that the purchase count is missing. Enter `5` and click **Try value** to see the result without changing the test data.

<img src="docs/images/ontology-reason.png" alt="Ren’s purchase count is missing, so membership in the preferred group is unknown." width="544">

In **Diagram**, click the order total condition `≥ 3000`, change it to `2999` and click **Apply**. Expected results stay fixed. Only `orderB` changes to **Applies** and shows ✗.

Under **Test cases**, select **Duplicate** and edit the inputs and expectations on a card. You can also edit the **JSON** directly. Check any expectations generated by **＋ Add boundary tests** against your requirements. Choose **Review changes** → **Overwrite file** to save diagram or card edits. Close without saving to discard them.

**Use or create rules in chat**

Use a Gemini text model that supports tool calls. With the sample selected, ask “Aki has an active membership and five purchases. Does a ¥4,500 order qualify for the discount?”

- **Standalone note** — Under **Knowledge → + → Create an ontology**, choose **Draft with AI**. This enables the `ontology` skill. Describe your rules, send the message, then choose **Review and save** on the validation card and **Save and use in chat**.
- **OKF bundle** — Select the bundle under **Knowledge → + → OKF**, enable `okf-ontology`, and ask it to build rules from the bundle’s documents and cite the sources. Save the validated document as `ontology.md` beside the bundle’s `index.md`.
- **Update rules** — Select the ontology under **Knowledge** and ask for a revision. Click **Review and save** on the validation card, select the file under **Save to**, then click **Review changes**. Check the rules and tests before clicking **Overwrite file**.
- **Overview** — Choose **Show ontology overview** to see how concepts connect. **Export to Canvas** saves a new `.canvas` beside the source file. Choosing a result for color coding also includes its individuals and values in the export.
- **Right-click shortcuts** — Right-click a note in the File explorer to use, validate, test, view or generate an ontology. **Generate an ontology from this note** fills the chat input for you to review and send. In the Markdown editor, these actions appear only in notes with `type: Ontology` or a valid ontology definition in a code block.

Both skills ask the model to include boundary tests and expected results. Tests are optional, so check that the draft includes both blocks before saving. Here’s a prompt for a new standalone note.

> Orders of ¥5,000 or more qualify for free shipping. Create the ontology and include tests for ¥4,999, ¥5,000 and a missing total. The expected results are “Does not apply”, “Applies” and “Unknown”, in that order.

For the full illustrated walkthrough (rule diagrams, comments, local testing, and chat integration), see the [Ontology Guide](https://takeshy.github.io/obsidian-llm-hub-common/#/guides/ontology).

---

# Workflow Builder

Build automated multi-step workflows directly in Markdown files. **No programming knowledge required** - just describe what you want in natural language, and the AI will create the workflow for you.

![Visual Workflow Editor](docs/images/visual_workflow.png)

## Running Workflows

**From Sidebar:**
1. Open **Workflow / skill** tab in sidebar
2. Open a file with a `workflow` code block (each file holds exactly one workflow — the filename is its display name)
3. Choose **Browse all workflows** from the dropdown to switch to another workflow file anywhere in the vault
4. Click **Run** to execute
5. Click **History** to view past runs

> **Migrating legacy files:** If you open a file that still contains multiple `workflow` code blocks (from before the 1-file-1-workflow redesign), the panel shows a **Split into individual files** button that writes blocks 2..N to sibling files. Skill capabilities, hotkeys, and event triggers bound to the original path stay attached to the first workflow — rebind them manually if needed.

**From Command Palette (Run Workflow):**

Use the command "Gemini Helper: Run Workflow" to browse and execute workflows from anywhere:

1. Open command palette and search "Run Workflow"
2. Browse all vault files with workflow code blocks (files in `workflows/` folder are shown first)
3. Preview the workflow content and AI generation history
4. Select a workflow and click **Run** to execute

![Run Workflow Modal](docs/images/workflow_list.png)

This is useful for quickly running workflows without navigating to the workflow file first.

![Workflow History](docs/images/workflow_history.png)

## Branching with AI decisions

Choose **Boolean, Noul, Score, Choice, or Multiple questions**. Score/Noul preserve raw numbers and branch at a threshold; Choice routes each choice to its own node. Multiple questions share one API request and save named JSON results for later conditions such as `{{result.urgency}} >= 1.5`. See the [node reference](docs/okf/gemini-helper-help/features/workflow-nodes.md#decision-branching) for configuration and examples.

A `decision` node evaluates `input` using its `prompt`, then follows `trueNext` or `falseNext`. Both fields support `{{variables}}`; for Boolean, optional `saveTo` stores `"true"` or `"false"`. A saved Gemini API key is sufficient; evaluation always uses `gemini-decision-2`, independently of the chat model. API failures, invalid responses, and cancellation stop execution without selecting a branch. Cloud API charges apply.

Workflows that specify Decision 1 automatically use Decision 2. Your thresholds stay unchanged. Check representative inputs near each threshold because the new model can assign different probabilities.

```hub-workflow
name: Decision routing
nodes:
  - id: input
    type: variable
    name: text
  - id: judge
    type: decision
    prompt: "Does this message request urgent action?"
    input: "{{text}}"
    saveTo: isUrgent
    trueNext: urgent
    falseNext: normal
  - id: urgent
    type: dialog
    message: "Urgent request"
    next: end
  - id: normal
    type: dialog
    message: "Normal request"
    next: end
```

## AI-Powered Workflow & Skill Creation

**You don't need to learn YAML syntax or node types.** Simply describe your workflow in plain language:

1. Open the **Workflow / skill** tab in the Gemini sidebar
2. Select **+ New (AI)** from the dropdown
3. Describe what you want: *"Create a workflow that summarizes the selected note and saves it to a summaries folder"*
4. Check **"Create as agent skill"** if you want to create an agent skill instead of a standalone workflow
5. Select a model and click **Generate**
6. The AI produces a plain-language **plan** first — review it and click **OK** to proceed, **Re-plan** to give feedback and regenerate the plan, or **Cancel** to abort
7. After generation, the AI runs a **review** over the result. If issues are found you can **OK** (with a confirmation prompt), **Refine** (regenerate using the review feedback), or **Cancel**. Clean reviews proceed automatically
8. The workflow is saved once you accept the final preview

> **Tip:** **+ New (AI)** always defaults the output path to `workflows/{{name}}` — each file can only hold one workflow, so the currently open file is never auto-filled as the target. If you pick a path that already contains a workflow, the modal asks you to choose a different one.

**Create workflow from any file:**

When opening the Workflow / skill tab with a file that has no workflow code block, a **"Create workflow with AI"** button is displayed. Click it to generate a new workflow (default output: `workflows/{{name}}.md`).

**@ File References:**

Type `@` in the description field to reference files:
- `@{selection}` - Current editor selection
- `@{content}` - Active note content
- `@path/to/file.md` - Any vault file

When you click Generate, file content is embedded directly into the AI request. YAML frontmatter is automatically stripped.

> **Tip:** This is useful for creating workflows based on existing workflow examples or templates in your vault.

**File Attachments:**

Click the attachment button to attach files (images, PDFs, text files) to your workflow generation request. This is useful for providing visual context or examples to the AI.

**Using External LLMs (Copy Prompt / Paste Response):**

You can use any external LLM (Claude, GPT, etc.) to generate workflows:

1. Enter the workflow name and description as usual
2. Click **Copy Prompt** - the full prompt is copied to your clipboard
3. Paste the prompt into your preferred LLM
4. Copy the LLM's response
5. Paste it into the **Paste Response** textarea that appears
6. Click **Apply** to create the workflow

The pasted response can be either raw YAML or a full Markdown document with `` ```workflow `` code blocks. Markdown responses are saved as-is, preserving any documentation the LLM included.

![Create Workflow with AI](docs/images/create_workflow_with_ai.png)

**Modal Controls:**

The AI workflow modal supports drag-and-drop positioning and corner resizing for a better editing experience.

**Request History:**

Each AI-generated workflow saves a history entry above the workflow code block, including:
- Timestamp and action (Created/Modified)
- Your request description
- Referenced file contents (in collapsible sections)
**Modify existing workflows the same way:**
1. Load any workflow
2. Click the **AI Modify** button (sparkle icon)
3. Describe changes: *"Add a step to translate the summary to Japanese"*
4. The same plan → generate → review flow runs. You can **Refine** the review result as many times as you want; each Refine triggers a new generation pass and a fresh review so the review always matches the final YAML
5. Review the before/after diff
6. Click **Apply Changes** to update

**Modify Skill with AI:**

When the active file is a `SKILL.md`, the Workflow / skill tab shows a **"Modify skill with AI"** button instead of (or alongside) the regular workflow modifier. It edits the skill as a whole — both the SKILL.md instructions body *and* the referenced workflow file — in one pass, preserving the skill's frontmatter (name, description, workflow entries).

**Execution History Reference:**

When modifying a workflow with AI, you can reference previous execution results to help the AI understand issues:

1. Click **Reference execution history** button
2. Select an execution run from the list (error runs are highlighted)
3. Choose which steps to include (error steps are pre-selected)
4. The AI receives the step input/output data to understand what went wrong

This is especially useful for debugging workflows - you can tell the AI "Fix the error in step 2" and it will see exactly what input caused the failure.

**Request History:**

When regenerating a workflow (clicking "No" on the preview), all previous requests in the session are passed to the AI. This helps the AI understand the full context of your modifications across multiple iterations.

**Manual Workflow Editing:**

Edit workflows directly in the visual node editor with drag-and-drop interface.

![Manual Workflow Editing](docs/images/modify_workflow_manual.png)

**Reload from File:**
- Select **Reload from file** from the dropdown to re-import workflow from the markdown file

## Available Node Types

26 node types are available for building workflows:

| Category | Nodes |
|----------|-------|
| Variables | `variable`, `set` |
| Control | `if`, `decision`, `ontology`, `while` |
| LLM | `command` |
| Data | `http`, `json`, `script` |
| Notes | `note`, `note-read`, `note-search`, `note-list`, `folder-list`, `open` |
| Files | `file-explorer`, `file-save` |
| Prompts | `prompt-file`, `prompt-selection`, `dialog` |
| Composition | `workflow` |
| RAG | `rag-sync` |
| External | `mcp`, `obsidian-command` |
| Utility | `sleep` |

The `ontology` node evaluates a vault ontology locally with onto-ts. It can branch on entailed, refuted or unknown and choose a single matching action from a list.

> **For detailed node specifications and examples, ask Gemini Helper chat. The built-in OKF knowledge source contains the current workflow reference.**

## Hotkey Mode

Assign keyboard shortcuts to run workflows instantly:

1. Open the workflow file (the filename becomes the hotkey's display name)
2. Click the keyboard icon (⌨️) in the Workflow panel footer
3. Go to Settings → Hotkeys → search "Workflow: [filename]"
4. Assign a hotkey (e.g., `Ctrl+Shift+T`)

When triggered by hotkey:
- `prompt-file` uses the active file automatically (no dialog)
- `prompt-selection` uses the current selection, or full file content if no selection

## Event Triggers

Workflows can be automatically triggered by Obsidian events:

![Event Trigger Settings](docs/images/event_setting.png)

| Event | Description |
|-------|-------------|
| Startup | Triggered once when the Obsidian workspace is ready |
| File Created | Triggered when a new file is created |
| File Modified | Triggered when a file is saved (debounced 5s) |
| File Deleted | Triggered when a file is deleted |
| File Renamed | Triggered when a file is renamed |
| File Opened | Triggered when a file is opened |

**Event trigger setup:**
1. Open the workflow file (the filename is used as the trigger's display name)
2. Click the zap icon (⚡) in the Workflow panel footer
3. Select which events should trigger the workflow
4. Optionally add a file pattern filter

### Sync RAG when Obsidian starts

Create a workflow containing a `rag-sync` node and select the RAG setting to synchronize. The node performs a full checksum-based incremental sync; unchanged files are skipped.

![RAG sync workflow](rag_workflow.png)

Open the event trigger dialog with the zap icon, enable **Startup**, and save. File patterns are ignored for startup triggers.

![Startup event trigger for RAG sync](rag_event.png)

After startup, open **History** to confirm the sync result and inspect uploaded, skipped, deleted, or failed files.

![RAG workflow execution log](rag_workflow_execution_log.png)

**File pattern examples:**
- `**/*.md` - All Markdown files in any folder
- `journal/*.md` - Markdown files in journal folder only
- `*.md` - Markdown files in root folder only
- `**/{daily,weekly}/*.md` - Files in daily or weekly folders
- `projects/[a-z]*.md` - Files starting with lowercase letter

**Event variables:** When triggered by an event, these variables are set automatically:

| Variable | Description |
|----------|-------------|
| `_eventType` | Event type: `startup`, `create`, `modify`, `delete`, `rename`, `file-open` |
| `_eventFilePath` | Path of the affected file (not set for startup) |
| `_eventFile` | JSON with file info (path, basename, name, extension) |
| `_eventFileContent` | File content (for create/modify/file-open events) |
| `_eventOldPath` | Previous path (for rename events only) |

> **Note:** `prompt-file` and `prompt-selection` nodes automatically use the event file when triggered by events. `prompt-selection` uses the entire file content as the selection.

---

# Dashboard Hub Integration

Dashboard functionality is provided by the separate [Dashboard Hub](https://github.com/takeshy/obsidian-dashboard-hub) plugin. When both plugins are enabled, Gemini Helper supplies Dashboard Hub with its configured Gemini models, Chat handoff, Base generation, text rewriting, and Workflow generation/execution. Dashboard Hub also contributes its `dashboard` Agent Skill to Gemini Helper at runtime.

Existing `.dashboard` files remain compatible. See the [Dashboard Hub documentation](https://github.com/takeshy/obsidian-dashboard-hub/blob/main/docs/dashboard.md) for dashboard features, widgets, storage, and schema.

---

# Accounting integration

Configure Gemini Decision 2 in Gemini Helper. In Accounting, open **Settings → Accounting → Decisions API**, choose the model and account, then save. The plugin can classify manual entries, receipt items and CSV descriptions. Gemini Helper handles the API request and keeps the key. Classification may incur charges. You can use this integration without installing Discussion Hub.

# Discussion Hub Integration

[Discussion Hub](https://github.com/takeshy/obsidian-discussion-hub) brings multiple AI providers into a shared conversation. When both plugins are enabled, Gemini Helper automatically registers its available non-image Gemini models with Discussion Hub. Responses are streamed into the discussion, and message attachments and the discussion system prompt are passed through to Gemini.

Configure your Google Gemini API key and API plan in Gemini Helper, then select a Gemini Helper model when creating or editing a Discussion Hub discussion. No additional integration settings are required.

---

# Common

## Supported Models

### Paid Plan
| Model | Description |
|-------|-------------|
| Gemini Helium | Default for new users on both plans, 1M unified context |
| Gemini 4 Carbon | Deep reasoning for complex tasks, 1M unified context |
| Gemini 4 Neon | Fast frontier reasoning, 1M unified context, thinking up to `xhigh` |
| Gemini 3.8 Flash | Fast model, 1M context |
| Gemini 3.5 Flash Lite | Low-latency, cost-effective model, 1M context |
| Gemma 4 | 31B, 26B A4B (MoE) |
| Gemini Nano Banana 3 | Image generation and editing. Used when chat switches to image generation automatically |
| Gemini Nano Banana 2.1 | Efficient image generation and editing with improved text rendering |
| Gemini 3.1 Flash Lite (Image) | Fastest, lowest-cost image generation, 1K |

> **Thinking mode:** Choose a model's supported thinking level in the selector beside the model picker. **Gemini 4 Neon** offers `default` / `low` / `medium` / `high` / `xhigh`, with `high` as the API default. **Gemini Helium** adds `minimal` to those options and uses it when legacy workflows turn thinking off. Other supported Gemini models offer levels up to `high`, with `minimal` where available. Gemma 4 and image models have no thinking selector. The setting is remembered per model, and prompts no longer change the thinking level automatically.

Gemini 4 Carbon requires a paid API key. It offers `default` / `low` / `medium` / `high`, with `default` using the API default of `medium`. Gemini 4 models keep thinking enabled. The legacy workflow thinking OFF option uses `low`.

### Free Plan
| Model | Vault Operations |
|-------|------------------|
| Gemini Helium | ✅ |
| Gemini 3.8 Flash | ✅ |
| Gemini 3.5 Flash Lite | ✅ |
| Gemma 4 (31B, 26B A4B MoE) | ✅ |

## Installation

### Community Plugins (Recommended)
1. Open **Settings → Community plugins** in Obsidian
2. Select **Browse**
3. Search for `Gemini Helper`
4. Install and enable the plugin

### BRAT
Use BRAT if you want to test beta versions directly from this repository.

1. Install [BRAT](https://github.com/TfTHacker/obsidian42-brat) plugin
2. Open BRAT settings → "Add Beta plugin"
3. Enter: `https://github.com/takeshy/obsidian-gemini-helper`
4. Enable the plugin in Community plugins settings

### Manual
1. Download `main.js`, `manifest.json`, `styles.css` from releases
2. Create `gemini-helper` folder in `.obsidian/plugins/`
3. Copy files and enable in Obsidian settings

### From Source
```bash
git clone https://github.com/takeshy/obsidian-gemini-helper
cd obsidian-gemini-helper
npm install
npm run build
```

## Configuration

### API Settings
1. Get API key from [ai.google.dev](https://ai.google.dev)
2. Enter in plugin settings
3. Select API plan (Free/Paid)

![Basic Settings](docs/images/setting_basic.png)

### Workspace Settings
- **Automatically save chat history** - Keep restorable chat files in the workspace folder. Conversations with approved Google Search remain excluded regardless of this setting
- **Maximum saved chat histories** - Delete the oldest automatic histories above the limit. Existing users default to unlimited (`0`); new installs default to `100`
- **System Prompt** - Additional AI instructions
- **Folders AI can access automatically** - Optional folder allowlist for automatic AI vault access. Leave empty to allow the whole vault; use Encryption for files the AI should never read
- **Tool Limits** - Control function call limits

![Tool Limits](docs/images/setting_tool_history.png)

### Chat Settings
- **Manual chat save folder** - Vault-relative destination used by the Chat **Save as note** button. Leave blank to save in the vault root
- Manual exports use `YYYYMMDD-HHmmss_Chat title.md`. Re-saving to the same folder updates the note; changing the folder applies to the next manual save
- Ordinary conversations export compact content without frontmatter. Google-restricted conversations use restorable Markdown that preserves the saving restriction and excludes Search Suggestions and raw search metadata. Manual saving never restarts automatic saving

### Encryption

Set up the encryption keys used to protect chat history, workflow execution logs, and individual encrypted files.

**Setup:**

1. Set a password in plugin settings (stored securely using public-key cryptography)

![Initial Encryption Setup](docs/images/setting_initial_encryption.png)

2. After setup, optionally toggle automatic encryption for each log type:
   - **Encrypt AI chat history** - Encrypt chat conversation files
   - **Encrypt workflow execution logs** - Encrypt workflow history files. Runs that read encrypted files are saved only while this is on. Otherwise a notice asks you to turn it on.

![Encryption Settings](docs/images/setting_encryption.png)

Each log setting can be enabled/disabled independently. The encrypted-file editor only requires the initial password/key setup; it does not require either log toggle.

**Features:**
- **Separate controls** - Choose which logs to encrypt (chat, workflow, or both)
- **Automatic encryption** - New files are encrypted when saved based on settings
- **Password caching** - Enter password once per session
- **Dedicated viewer** - Encrypted files open in a secure editor with preview
- **Searchable metadata** - Add an optional description and explicitly public key/value metadata without decrypting the file
- **Decrypt option** - Remove encryption from individual files when needed

**How it works:**

```
[Setup - once when setting password]
Password → Generate key pair (RSA) → Encrypt private key → Store in settings

[Encryption - for each file]
File content → Encrypt with new AES key → Encrypt AES key with public key
→ Save to file: encrypted data + encrypted private key (from settings) + salt

[Decryption]
Password + salt → Restore private key → Decrypt AES key → Decrypt file content
```

- Key pair is generated once (RSA generation is slow), AES key is generated per file
- Each file stores: encrypted content + encrypted private key (copied from settings) + salt
- Files are self-contained — decryptable with just the password, no plugin dependency

<details>
<summary>Python decryption script (click to expand)</summary>

```python
#!/usr/bin/env python3
"""Decrypt Gemini Helper encrypted files without the plugin."""
import base64, sys, re, getpass
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.asymmetric import padding

def decrypt_file(filepath: str, password: str) -> str:
    with open(filepath, 'r') as f:
        content = f.read()

    # Parse YAML frontmatter
    match = re.match(r'^---\n([\s\S]*?)\n---\n([\s\S]*)$', content)
    if not match:
        raise ValueError("Invalid encrypted file format")

    frontmatter, encrypted_data = match.groups()
    key_match = re.search(r'^key:\s*(.+)$', frontmatter, re.MULTILINE)
    salt_match = re.search(r'^salt:\s*(.+)$', frontmatter, re.MULTILINE)
    if not key_match or not salt_match:
        raise ValueError("Missing key or salt in frontmatter")

    enc_private_key = base64.b64decode(key_match.group(1).strip())
    salt = base64.b64decode(salt_match.group(1).strip())
    data = base64.b64decode(encrypted_data.strip())

    # Derive key from password
    kdf = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=100000)
    derived_key = kdf.derive(password.encode())

    # Decrypt private key
    iv, enc_priv = enc_private_key[:12], enc_private_key[12:]
    private_key_pem = AESGCM(derived_key).decrypt(iv, enc_priv, None)
    private_key = serialization.load_der_private_key(base64.b64decode(private_key_pem), None)

    # Parse encrypted data: key_length(2) + enc_aes_key + iv(12) + enc_content
    key_len = (data[0] << 8) | data[1]
    enc_aes_key = data[2:2+key_len]
    content_iv = data[2+key_len:2+key_len+12]
    enc_content = data[2+key_len+12:]

    # Decrypt AES key with RSA private key
    aes_key = private_key.decrypt(enc_aes_key, padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))

    # Decrypt content
    return AESGCM(aes_key).decrypt(content_iv, enc_content, None).decode('utf-8')

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(f"Usage: {sys.argv[0]} <encrypted_file>")
        sys.exit(1)
    password = getpass.getpass("Password: ")
    print(decrypt_file(sys.argv[1], password))
```

Requires: `pip install cryptography`

</details>

> **Warning:** If you forget your password, encrypted files cannot be recovered. Keep your password safe.

> **Tip:** To encrypt all files in a directory at once, use a workflow. Ask Gemini Helper chat for the current `obsidian-command` workflow example.

![File Encryption Workflow](docs/images/enc.png)

**Security benefits:**
- **Protected from AI chat** - Encrypted files cannot be read by AI vault operations (`read_note` tool). This keeps sensitive data like API keys safe from accidental exposure during chat.
- **Workflow access with password** - Workflows can read encrypted files using the `note-read` node. When accessed, a password dialog appears, and the password is cached for the session.
- **Store secrets safely** - Instead of writing API keys directly in workflows, store them in encrypted files. The workflow reads the key at runtime after password verification.

### Slash Commands
- Define custom prompt templates triggered by `/`
- Optional model and search override per command

![Slash Commands](docs/images/setting_slash_command.png)

## Requirements

- Obsidian v0.15.0+
- Google AI API key
- Desktop and mobile supported

## Privacy

**Data stored locally:**
- API key (stored in Obsidian settings)
- Chat history (as Markdown files, optionally encrypted)
- Workflow execution history (optionally encrypted)
- Encryption keys (private key encrypted with your password)

**Data sent to Google:**
- All chat messages and file attachments are sent to Google Gemini API for processing
- When RAG is enabled, vault files are uploaded to Google File Search
- When Web Search is enabled, Google mode uses Gemini Google Search Grounding; external mode sends queries to Tavily or Brave Search and supplies results to Gemini as tool context

**Data sent to third-party services:**
- Workflow `http` nodes can send data to any URL specified in the workflow

**MCP servers (optional):**
- Workflow `mcp` nodes use the URL specified on the node. A `command` node can select servers from plugin settings with `mcpServers`.
- MCP servers are external services that provide additional tools and capabilities

**Security notes:**
- Review workflows before running - `http` nodes can transmit vault data to external endpoints
- Workflow `note` nodes show a confirmation dialog before writing files (default behavior)
- Slash commands with `confirmEdits: false` will auto-apply file edits without showing Apply/Discard buttons
- Sensitive credentials: Do not store API keys or tokens directly in workflow YAML (`http` headers, `mcp` settings, etc.). Instead, store them in encrypted files and use `note-read` node to retrieve them at runtime. Workflows can read encrypted files with password prompt.

See [Google AI Terms of Service](https://ai.google.dev/terms) for data retention policies.

## License

MIT

## Links

- [Gemini API Docs](https://ai.google.dev/docs)
- [Obsidian Plugin Docs](https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin)

## Related Plugins

> **Since v1.11.0, this plugin focuses exclusively on Gemini-related features.**
> CLI support has been removed. A new plugin [obsidian-llm-hub](https://github.com/takeshy/obsidian-llm-hub) has been created with CLI and multiple LLM provider support (OpenAI, Claude, OpenRouter, Local LLM).

| Plugin | Description |
|--------|-------------|
| obsidian-gemini-helper | Gemini-focused (RAG via File Search API) |
| obsidian-llm-hub | Multi-LLM support, Desktop Only (RAG via Embedding, supports gemini-embedding-2-preview) |
| obsidian-local-llm-hub | Local LLM only (RAG via local embeddings only) |
| obsidian-discussion-hub | Shared multi-model discussions using models supplied by compatible AI plugins |

## Support

If you find this plugin useful, consider buying me a coffee!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/takeshy)

## MCP approval and read-only Vault tools

MCP calls require approval by default. The dialog shows the server, tool, and arguments with Allow once, Always allow this tool, and Deny. Closing denies the call. Enable Always approve in server settings to skip all confirmations, or remove an allowed tool and save to require approval again. Workflow command and mcp nodes support `confirm: "false"` for automatic execution. Vault read-only mode permits search and reading while external MCP and skill tools keep separate permissions. Connection testing locks editing and saving and keeps errors visible for correction. HTTP transport is supported; local stdio command parsing does not apply.
