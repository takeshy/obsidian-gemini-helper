---
type: Feature
title: Live Voice Conversation
description: Gemini Live voice sessions with optional chat context, Vault reading, chat-approved writes, Google/Tavily/Brave search, File Search, and transcript history.
tags: [live, voice, audio, gemini, rag]
timestamp: 2026-12-19T00:00:00Z
---

# Live voice conversation

Enable **Use current chat settings** in Call settings to use the current chat model for tasks while the Live model handles conversation. Check the displayed Vault permissions, auto-approval target, skills, MCP servers and search settings before starting. For example, ask “Run my weekly review workflow” with its skill enabled. Chat handles the request with its usual tools and approvals, and sends its text result back to the voice provider. Both models may incur charges. The chat and call share recent history. Leave the option off to use Live’s independent tool settings.

Select a microphone and audio output, or keep System default. Use Allow microphone and refresh devices if devices or names are missing; this briefly opens the microphone locally without sending audio. Selections are saved on this device. Stop before changing devices. If output selection is unavailable, choose the output in system sound settings. If a saved device is disconnected, reconnect it or select another device. Check system microphone permission if access is denied.

Save your Google API key in Gemini Helper settings, then click the microphone in the chat header. Choose a Live model and voice independently of the normal chat model, then select Start conversation and allow microphone access. Setup closes and speech appears directly in the existing chat sidebar, with mute, Stop, and End conversation controls below the messages. Gemini Live does not require speech-popup. API charges apply and the voice is AI generated.

Choose Gemini 4 Live or Gemini 3.8 Live. Gemini 4 Live starts in fast mode. Choose Low, Medium, or High for deeper reasoning.

Speak naturally, interrupt, or mute. Stop releases the microphone and playback resources while retaining the transcript. Use Call settings while stopped to change the model, voice, devices, and file/RAG access before restarting. End conversation or Return to chat restores the text composer with your draft intact so you can continue by text. Partial speech updates existing chat messages, with history checkpoints during the call and a final save when it ends. Finish the call before starting or loading a different chat. Automatic history and encryption settings apply. Conversations whose automatic saving was disabled by Google Web search keep that restriction. Raw audio is not saved. Disconnects stop the session and require an explicit restart.

Editing notes, hiding the sidebar, or switching to Workflow keeps the call running. Use the Obsidian status bar to return to the call or Stop it. Closing the Gemini Helper view releases the microphone and playback and saves the final transcript.

This option is off by default and requires a configured chat model. Live exposes only `run_agent` while linked. One task can run at a time. Stop cancels pending work, but does not undo completed actions. Each request has a five-minute timeout. The voice provider receives up to 16,000 characters of the reply. Open the chat for the full result.

In standalone mode, choose prior chat context, Vault reading, Vault writing, and RAG independently. Prior context includes the last 20 text messages, up to 40,000 characters. File tools honor the configured AI folder access and can read unsaved editor text. Enable **Write vault notes** to create notes, append dictation, or edit existing passages in allowed folders. Writing is off by default. In Call settings, set auto-approval and choose a target file or folder. Chat and Live share these settings. Other writes within the allowed folders open the chat diff dialog to apply, request changes, or cancel. For example, say “Change Friday to Monday in the first paragraph of this note”, “Append this to my current note” and dictate the text, or say “Save this as a new note in Meeting Notes” and give the note a title. Deletion, skills, scripts, and MCP are unavailable.

In **Web search**, choose Google Search, Tavily, or Brave Search. Search is off by default. Tavily and Brave use their saved keys from Settings → Web search and follow the normal transcript history settings. With Google Search, the transcript and search suggestions stay in the call.

RAG uses the selected Gemini File Search setting, including its internal store or external stores and metadata filter. A separate Gemini text request retrieves evidence and returns it to the voice model; this incurs additional API usage. File Search can be used with direct Vault access off. Vault tool folder limits do not filter indexed results. The dialog shows whether retrieval has run, its actual result count, or a search error. A setting without a synced/configured store returns an explicit error.

Live connects directly to Google's official endpoints. A single-use, setup-bound ephemeral token authenticates the audio WebSocket; the saved API key is used to create the token and for optional File Search requests. Microphone access and Web Audio/AudioWorklet support are required in the Obsidian runtime.
