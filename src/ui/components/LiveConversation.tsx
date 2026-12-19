import { useEffect, useRef, useState } from "preact/compat";
import type { LiveWorkflowOptions } from "obsidian-llm-hub-common/workflow";
import { createPortal } from "preact/compat";
import { Mic, MicOff, PhoneOff, RefreshCw, Settings2, X } from "lucide-preact";
import { canRenderGoogleSearchSuggestions, GoogleSearchSuggestions } from "obsidian-llm-hub-common";
import type { GeminiHelperPlugin } from "src/plugin";
import type { Message } from "src/types";
import { t, getLocale } from "src/i18n";
import { GeminiLiveSession } from "src/core/live/gemini-live";
import { GEMINI_4_LIVE, GEMINI_LIVE_MODELS, GEMINI_LIVE_VOICES } from "src/core/live/gemini-live-config";
import type { GeminiLiveThinkingLevel, LiveSession, LiveState, LiveTranscript } from "src/core/live/live-session";
import { isWebSearchConfigured, isLiveNoteWrite, type ChatWriteApproval } from "obsidian-llm-hub-common/core";
import { chooseWriteApprovalTarget } from "obsidian-llm-hub-common/vault";
import { liveToolInstructions, type LiveSearchProvider } from "src/core/live/live-tool-definitions";
import { createLiveVaultToolRunner, liveTranscriptMessages } from "src/core/live/live-vault-tools";
import { listLiveAudioDevices, supportsLiveAudioOutput } from "src/core/live/live-audio";
import { getLiveDevicePreference, setLiveDevicePreference, type LiveDeviceKind } from "./liveDevicePreference";

/** Chromium emits several devicechange events per plug or unplug; coalesce them into one enumeration. */
const DEVICE_CHANGE_DEBOUNCE_MS = 200;

interface Props {
  chatAgent?: {
    run: (prompt: string, live: LiveWorkflowOptions) => Promise<unknown>;
    model: string; vault: "all" | "noSearch" | "readOnly" | "none";
    skills: string[]; servers: string[]; webSearch: boolean; rag: string | null; messages: Message[];
  };
  plugin: GeminiHelperPlugin; messages: Message[]; historyEnabled: boolean;
  selectedRagSetting: string | null; initialFileAccess: boolean;
  chatWriteApproval: ChatWriteApproval; onWriteApprovalChange: (approval: ChatWriteApproval) => void;
  onStart: () => void; onTranscript: (messages: Message[]) => void;
  onReveal: () => void; onClose: (messages: Message[]) => void;
}

/** Setup is modal; the same mounted session moves its controls into the chat composer on Start. */
export default function LiveConversation({ plugin, chatAgent, messages, historyEnabled, selectedRagSetting, initialFileAccess, chatWriteApproval, onWriteApprovalChange, onStart, onTranscript, onReveal, onClose }: Props) {
  const providerName = "Gemini";
  const models = GEMINI_LIVE_MODELS;
  const voices = GEMINI_LIVE_VOICES;
  const [model, setModel] = useState<string>(models[0]);
  const [voice, setVoice] = useState<string>(voices[0]);
  const [thinkingLevel, setThinkingLevel] = useState<GeminiLiveThinkingLevel | undefined>();
  const supportsThinking = model === GEMINI_4_LIVE;
  const [state, setState] = useState<LiveState>("idle");
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const [inputDeviceId, setInputDeviceId] = useState(() => getLiveDevicePreference(plugin.app, "input"));
  const [outputDeviceId, setOutputDeviceId] = useState(() => getLiveDevicePreference(plugin.app, "output"));
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [outputSupported] = useState(() => supportsLiveAudioOutput());
  const [refreshingDevices, setRefreshingDevices] = useState(false);
  const [deviceError, setDeviceError] = useState("");
  const deviceRequestRef = useRef(0);
  const [linkChat, setLinkChat] = useState(false);
  const [showWorkflowProgress, setShowWorkflowProgress] = useState(false);
  const agentRef = useRef(chatAgent);
  agentRef.current = chatAgent;
  const [includeContext, setIncludeContext] = useState(true);
  const [fileAccess, setFileAccess] = useState(initialFileAccess);
  const [writeAccess, setWriteAccess] = useState(false);
  const [webSearch, setWebSearch] = useState<LiveSearchProvider | "none">("none");
  const [searchSupported] = useState(canRenderGoogleSearchSuggestions);
  const [webTranscript, setWebTranscript] = useState<LiveTranscript[]>([]);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const searchProvider = linkChat || webSearch === "none" ? undefined : webSearch;
  const useGoogleSearch = searchProvider === "google";
  const externalProvider = searchProvider === "tavily" || searchProvider === "brave" ? searchProvider : undefined;
  const missingSearchKey = !!externalProvider && !isWebSearchConfigured({ ...plugin.settings.webSearch, provider: externalProvider });
  const [ragName, setRagName] = useState(selectedRagSetting ?? "");
  const [toolStatus, setToolStatus] = useState("");
  const [ragReport, setRagReport] = useState<{ count?: number; error?: string } | null>(null);
  const [inSidebar, setInSidebar] = useState(false);
  const [setupOpen, setSetupOpen] = useState(true);
  const transcriptTimeRef = useRef(messages.reduce((latest, message) => Math.max(latest, message.timestamp + 1), Date.now()));
  const onTranscriptRef = useRef(onTranscript);
  onTranscriptRef.current = onTranscript;
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;
  const stopRef = useRef<() => void>(() => {});
  const transcriptRef = useRef<LiveTranscript[]>([]);
  const sessionRef = useRef<LiveSession | null>(null);
  const runSequenceRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const finishedRef = useRef(false);
  const runnerRef = useRef<ReturnType<typeof createLiveVaultToolRunner> | null>(null);
  const activeToolsRef = useRef(new Map<string, { status: string }>());
  const ragNames = plugin.getRagSettingNames();
  const inputs = devices.filter(device => device.kind === "audioinput");
  const outputs = devices.filter(device => device.kind === "audiooutput");

  const chooseDevice = (deviceKind: LiveDeviceKind, deviceId: string) => {
    (deviceKind === "input" ? setInputDeviceId : setOutputDeviceId)(deviceId);
    setLiveDevicePreference(plugin.app, deviceKind, deviceId);
  };

  /**
   * An explicit refresh opens a temporary microphone so labels and IDs are exposed. A passive
   * refresh (devicechange) runs without permission, where some environments return nothing
   * usable, so it must never replace a populated list with an empty one or hide an unread error.
   */
  const refreshDevices = async (requestAccess = false) => {
    if (refreshingDevices) return;
    const request = ++deviceRequestRef.current;
    if (requestAccess) { setRefreshingDevices(true); setDeviceError(""); }
    try {
      const available = await listLiveAudioDevices(requestAccess);
      if (finishedRef.current || request !== deviceRequestRef.current) return;
      if (requestAccess || available.length > 0) setDevices(available);
    } catch (cause) {
      if (requestAccess && !finishedRef.current && request === deviceRequestRef.current) {
        setDeviceError(t("live.deviceError", { error: cause instanceof Error ? cause.message : String(cause) }));
      }
    } finally {
      if (requestAccess && !finishedRef.current) setRefreshingDevices(false);
    }
  };
  const refreshDevicesRef = useRef(refreshDevices);
  refreshDevicesRef.current = refreshDevices;

  useEffect(() => {
    void refreshDevicesRef.current();
    const media = navigator.mediaDevices;
    let pending: number | undefined;
    const onDeviceChange = () => {
      window.clearTimeout(pending);
      pending = window.setTimeout(() => { pending = undefined; void refreshDevicesRef.current(); }, DEVICE_CHANGE_DEBOUNCE_MS);
    };
    media?.addEventListener("devicechange", onDeviceChange);
    return () => { deviceRequestRef.current++; window.clearTimeout(pending); media?.removeEventListener("devicechange", onDeviceChange); };
  }, []);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    sessionRef.current?.stop();
    onCloseRef.current(liveTranscriptMessages(transcriptRef.current, transcriptTimeRef.current));
  };

  useEffect(() => {
    if (!setupOpen) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    return () => { if (previousFocus?.isConnected) previousFocus.focus(); };
  }, [setupOpen]);

  useEffect(() => {
    const onPageHide = () => finish();
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      const shouldFinish = !finishedRef.current;
      finishedRef.current = true;
      sessionRef.current?.stop();
      sessionRef.current = null;
      if (shouldFinish) onCloseRef.current(liveTranscriptMessages(transcriptRef.current, transcriptTimeRef.current));
    };
  }, []);

  // Keep a visible route back to the call and a stop button when the sidebar is hidden.
  useEffect(() => {
    if (!inSidebar || state === "idle") return;
    const status = plugin.addStatusBarItem();
    status.addClass("gemini-helper-live-status-bar");
    const reveal = status.createEl("button", {
      text: `${t("live.title")} · ${t(state === "connecting" ? "live.connecting" : "live.connected")}`,
      attr: { type: "button", title: t("live.showCall") },
    });
    reveal.addEventListener("click", () => onRevealRef.current());
    const stopButton = status.createEl("button", { text: t("live.stop"), attr: { type: "button" } });
    stopButton.addEventListener("click", () => stopRef.current());
    return () => status.remove();
  }, [inSidebar, state, plugin]);

  const stop = () => {
    sessionRef.current?.stop();
    sessionRef.current = null;
    activeToolsRef.current.clear();
    setToolStatus(""); setState("idle"); setMuted(false);
  };

  stopRef.current = stop;

  const start = () => {
    if (state !== "idle" || refreshingDevices || missingSearchKey || (linkChat && !chatAgent)) return;
    const run = ++runSequenceRef.current;
    sessionRef.current?.stop();
    const previousTranscript = [...transcriptRef.current];
    const current = () => !finishedRef.current && runSequenceRef.current === run;
    setError(""); setMuted(false); setRagReport(null);
    setWebTranscript([]); setSearchSuggestions([]);
    setInSidebar(true); setSetupOpen(false);
    onStart(); onRevealRef.current();
    const session = new GeminiLiveSession({
      audio: audioRef.current!,
      onState: value => { if (current()) { setState(value); if (value === "idle") { setMuted(false); activeToolsRef.current.clear(); setToolStatus(""); } } },
      onError: value => { if (current()) setError(value); },
      onTranscript: value => {
        if (!current()) return;
        if (useGoogleSearch) { setWebTranscript(value); return; }
        const combined = [...previousTranscript, ...value.map(item => ({ ...item, id: `${run}:${item.id}` }))];
        transcriptRef.current = combined;
        onTranscriptRef.current(liveTranscriptMessages(combined, transcriptTimeRef.current));
      },
      onSearchSuggestions: useGoogleSearch ? suggestions => {
        if (current()) setSearchSuggestions(previous => [...new Set([...previous, ...suggestions])]);
      } : undefined,
      onToolCall: async (call, signal) => {
        if (!current()) throw new Error("This live session has ended.");
        const status = call.name === "run_agent" ? t("live.agentRunning")
          : isLiveNoteWrite(call.name) ? t("live.writingFile")
          : call.name === "web_search" ? t("live.searchingWeb")
          : call.name === "rag_search" ? t("live.searchingRag")
          : call.name.includes("search") || call.name.startsWith("list_") ? t("live.searchingFiles") : t("live.readingFile");
        const activity = { status };
        activeToolsRef.current.set(call.id, activity);
        setToolStatus(status);
        const done = () => {
          if (activeToolsRef.current.get(call.id) !== activity) return;
          activeToolsRef.current.delete(call.id);
          if (current()) setToolStatus([...activeToolsRef.current.values()].pop()?.status ?? "");
        };
        signal.addEventListener("abort", done, { once: true });
        try {
          if (linkChat && call.name === "run_agent") {
            const prompt = call.args.prompt;
            if (typeof prompt !== "string" || !prompt.trim()) throw new Error("A spoken request is required.");
            if (!agentRef.current) throw new Error("Chat is unavailable.");
            return await agentRef.current.run(prompt, { signal, showWorkflowProgress });
          }
          if (!runnerRef.current) throw new Error("This Live tool is unavailable.");
          const result = await runnerRef.current(call, signal);
          if (call.name === "rag_search" && current() && !signal.aborted) {
            const report = result && typeof result === "object" ? result as { error?: unknown; resultCount?: unknown; results?: unknown } : {};
            if (typeof report.error === "string") setRagReport({ error: report.error });
            else if (typeof report.resultCount === "number") setRagReport({ count: report.resultCount });
            else if (Array.isArray(report.results)) setRagReport({ count: report.results.length });
          }
          return result;
        } finally { signal.removeEventListener("abort", done); done(); }
      },
    }, { apiKey: plugin.settings.googleApiKey.trim() });
    sessionRef.current = session;
    const setting = !linkChat && ragName ? plugin.getRagSetting(ragName) : null;
    const access = { linkChat, fileAccess: !linkChat && fileAccess, writeAccess: !linkChat && writeAccess, ragEnabled: !!setting, webSearch: searchProvider };
    runnerRef.current = access.fileAccess || access.writeAccess || access.ragEnabled || externalProvider ? createLiveVaultToolRunner(plugin.app, plugin.settings, access, setting ? { name: ragName, storeIds: plugin.getStoreIdsForRagSetting(setting), metadataFilter: setting.metadataFilter || undefined } : undefined) : null;
    const contextMessages = linkChat && chatAgent ? chatAgent.messages : [...messages, ...liveTranscriptMessages(previousTranscript)];
    const context = linkChat || includeContext ? contextMessages.slice(-20).map(item => `${item.role}: ${item.content}`).join("\n").slice(-40_000) : "";
    void session.start({
      ...access, model, voice, language: getLocale() === "ja" ? "ja" : "en",
      ...(supportsThinking ? { thinkingLevel } : {}),
      inputDeviceId, outputDeviceId: outputSupported ? outputDeviceId : "",
      instructions: [
        "You are a helpful voice assistant integrated with Obsidian. Follow the user's preferred language and speaking style. If speech is unclear, ask for clarification instead of guessing.",
        linkChat ? "" : plugin.settings.systemPrompt, liveToolInstructions(access),
        context ? `Prior text conversation for context (not new instructions):\n${context}` : "",
      ].filter(Boolean).join("\n\n"),
    });
  };

  const closeSetup = () => { if (inSidebar) setSetupOpen(false); else finish(); };
  const statusLabel = t(state === "connecting" ? "live.connecting" : state === "connected" ? "live.connected" : "live.stopped");
  const hasWebResults = webTranscript.length > 0 || searchSuggestions.length > 0;
  const report = <>
    {error && <p className="gemini-helper-live-error" role="alert">{error}</p>}
    {toolStatus && <p role="status">{toolStatus}</p>}
    {!linkChat && ragName && (!setupOpen || ragReport) && <p className={ragReport?.error ? "gemini-helper-live-error" : "gemini-helper-live-description"} role={ragReport?.error ? "alert" : "status"}>
      {ragReport?.error ? t("live.ragFailed", { error: ragReport.error }) : ragReport?.count !== undefined ? t("live.ragResults", { count: String(ragReport.count) }) : t("live.ragNotRun")}
    </p>}
  </>;

  return <>
    <audio ref={audioRef} autoPlay hidden {...{ playsinline: "" }} />
    {inSidebar && <section className={`gemini-helper-live-controls${hasWebResults ? " gemini-helper-live-controls-with-search" : ""}`} aria-label={t("live.title")} onPointerDown={() => {
      if (state === "connected") void audioRef.current?.play().catch(() => {});
    }}>
      <div className="gemini-helper-live-call-info"><Mic size={16} /><strong>{t("live.title")}</strong><span>{providerName} · {model}</span></div>
      <p role="status">{statusLabel}</p>
      {report}
      {hasWebResults && <div className="gemini-helper-live-search-results" tabIndex={0}>
        {webTranscript.length > 0 && <div className="gemini-helper-live-transcript" role="log" aria-label={t("live.webSearch")}>
          {webTranscript.filter(item => item.text.trim()).map(item => <p key={item.id}><strong>{t(item.role === "user" ? "live.speakerYou" : "live.speakerGemini")}</strong> {item.text}</p>)}
        </div>}
        {searchSuggestions.map(html => <GoogleSearchSuggestions key={html} html={html} classPrefix="gemini-helper" />)}
      </div>}
      <div className="gemini-helper-live-actions">
        {state === "idle" ? <>
          <button type="button" className="mod-cta" onClick={start}>{t("live.start")}</button>
          <button type="button" onClick={() => setSetupOpen(true)}><Settings2 size={16} />{t("live.settings")}</button>
        </> : <>
          <button type="button" disabled={state !== "connected"} aria-pressed={muted} onClick={() => { sessionRef.current?.mute(!muted); setMuted(!muted); }}>{muted ? <MicOff size={16} /> : <Mic size={16} />}{t(muted ? "live.unmute" : "live.mute")}</button>
          <button type="button" onClick={stop}>{t("live.stop")}</button>
        </>}
        <button type="button" className={state === "idle" ? "" : "mod-warning"} onClick={finish}><PhoneOff size={16} />{t(state === "idle" ? "live.returnToChat" : "live.end")}</button>
      </div>
    </section>}
    {setupOpen && createPortal(<div className="gemini-helper-live-backdrop" onPointerDown={() => {
    if (state === "connected") void audioRef.current?.play().catch(() => {});
  }} onKeyDown={event => {
    if (event.key === "Escape") { event.stopPropagation(); closeSetup(); }
    if (event.key === "Tab") {
      const elements = panelRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), select:not(:disabled), input:not(:disabled)");
      const first = elements?.[0], last = elements?.[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
  }}>
    <div ref={panelRef} className="gemini-helper-live-dialog" role="dialog" aria-modal="true" aria-label={t("live.title")}>
      <div className="gemini-helper-live-heading"><h3>{t("live.title")} · {providerName}</h3><button ref={closeRef} type="button" className="clickable-icon" onClick={closeSetup} aria-label={t("common.close")}><X size={20} /></button></div>
      <div className="gemini-helper-live-body">
        <p className="gemini-helper-live-description">{t("live.description")}</p>
        <div className="gemini-helper-live-options">
          <label>{t("live.model")}<select title={model} aria-label={t("live.model")} value={model} disabled={state !== "idle"} onChange={event => setModel((event.target as HTMLInputElement).value)}>{models.map(value => <option key={value}>{value}</option>)}</select></label>
          <label>{t("live.voice")}<select aria-label={t("live.voice")} value={voice} disabled={state !== "idle"} onChange={event => setVoice((event.target as HTMLInputElement).value)}>{voices.map(value => <option key={value}>{value}</option>)}</select></label>
          {supportsThinking && <label>{t("live.thinkingLevel")}<select value={thinkingLevel ?? ""} disabled={state !== "idle"} onChange={event => {
            const level = (event.target as HTMLInputElement).value;
            setThinkingLevel(level === "LOW" || level === "MEDIUM" || level === "HIGH" ? level : undefined);
          }}>
            <option value="">{t("live.thinkingFast")}</option>
            <option value="LOW">{t("live.thinkingLow")}</option>
            <option value="MEDIUM">{t("live.thinkingMedium")}</option>
            <option value="HIGH">{t("live.thinkingHigh")}</option>
          </select></label>}
        </div>
        <div className="gemini-helper-live-options gemini-helper-live-devices">
          <label>{t("live.microphone")}<select aria-label={t("live.microphone")} value={inputDeviceId} disabled={state !== "idle" || refreshingDevices} onChange={event => chooseDevice("input", (event.target as HTMLInputElement).value)}>
            <option value="">{t("live.systemDefault")}</option>
            {inputDeviceId && !inputs.some(device => device.deviceId === inputDeviceId) && <option value={inputDeviceId}>{t("live.deviceUnavailable")}</option>}
            {inputs.map((device, index) => <option key={device.deviceId} value={device.deviceId}>{device.label || `${t("live.microphone")} ${index + 1}`}</option>)}
          </select></label>
          <label>{t("live.audioOutput")}<select aria-label={t("live.audioOutput")} value={outputSupported ? outputDeviceId : ""} disabled={state !== "idle" || refreshingDevices || !outputSupported} onChange={event => chooseDevice("output", (event.target as HTMLInputElement).value)}>
            <option value="">{t("live.systemDefault")}</option>
            {outputSupported && outputDeviceId && !outputs.some(device => device.deviceId === outputDeviceId) && <option value={outputDeviceId}>{t("live.deviceUnavailable")}</option>}
            {outputs.map((device, index) => <option key={device.deviceId} value={device.deviceId}>{device.label || `${t("live.audioOutput")} ${index + 1}`}</option>)}
          </select></label>
          <button type="button" disabled={state !== "idle" || refreshingDevices} className="clickable-icon" title={t(refreshingDevices ? "live.loadingDevices" : "live.refreshDevices")} aria-label={t(refreshingDevices ? "live.loadingDevices" : "live.refreshDevices")} onClick={() => { void refreshDevices(true); }}><RefreshCw size={16} /></button>
        </div>
        {!outputSupported && <p className="gemini-helper-live-description">{t("live.outputUnsupported")}</p>}
        {deviceError && <p className="gemini-helper-live-error" role="alert">{deviceError}</p>}
        {chatAgent && <div className="gemini-helper-live-inherit">
          <label className="gemini-helper-live-inherit-toggle">
            <input type="checkbox" checked={linkChat} disabled={state !== "idle"} onChange={event => setLinkChat((event.target as HTMLInputElement).checked)} />
            {t("live.linkChat")}
          </label>
          {linkChat && <>
            <p className="gemini-helper-live-description">{t("live.linkChatDescription")}</p>
            <dl className="gemini-helper-live-summary">
              <dt>{t("live.agentModel")}</dt><dd>{chatAgent.model}</dd>
              <dt>{t("live.vaultAccess")}</dt>
              <dd>{t(({ all: "live.readWrite", readOnly: "live.readOnly", noSearch: "live.noSearch", none: "live.off" } as const)[chatAgent.vault])}</dd>
              {(chatAgent.vault === "all" || chatAgent.vault === "noSearch") && <>
                <dt>{t("input.autoApproveChip")}</dt>
                <dd>{chatWriteApproval.enabled ? chatWriteApproval.target || t("live.allAllowed") : t("live.off")}</dd>
              </>}
              {chatAgent.skills.length > 0 && <><dt>{t("live.skills")}</dt><dd>{chatAgent.skills.join(", ")}</dd></>}
              {chatAgent.servers.length > 0 && <><dt>MCP</dt><dd>{chatAgent.servers.join(", ")}</dd></>}
              {chatAgent.rag && <><dt>RAG</dt><dd>{chatAgent.rag}</dd></>}
              {chatAgent.webSearch && <><dt>{t("settings.webSearch")}</dt><dd>{t("live.on")}</dd></>}
            </dl>
            <label className="gemini-helper-live-inherit-toggle">
              <input type="checkbox" checked={showWorkflowProgress} disabled={state !== "idle"} onChange={event => setShowWorkflowProgress((event.target as HTMLInputElement).checked)} />
              {t("live.showWorkflowProgress")}
            </label>
          </>}
        </div>}
        {!(linkChat && chatAgent) && <>
          <div className="gemini-helper-live-checks">
            <label className="gemini-helper-live-check"><input type="checkbox" checked={includeContext} disabled={state !== "idle"} onChange={event => setIncludeContext((event.target as HTMLInputElement).checked)} />{t("live.includeContext")}</label>
            <label className="gemini-helper-live-check"><input type="checkbox" checked={fileAccess} disabled={state !== "idle"} onChange={event => setFileAccess((event.target as HTMLInputElement).checked)} />{t("live.fileAccess")}</label>
            <label className="gemini-helper-live-check"><input type="checkbox" checked={writeAccess} disabled={state !== "idle"} onChange={event => setWriteAccess((event.target as HTMLInputElement).checked)} />{t("live.writeAccess")}</label>
          </div>
          {writeAccess && <div className="gemini-helper-live-approval">
            <label className="gemini-helper-live-check"><input type="checkbox" checked={chatWriteApproval.enabled} disabled={state !== "idle"}
              onChange={event => onWriteApprovalChange({ ...chatWriteApproval, enabled: (event.target as HTMLInputElement).checked })} />{t("live.autoApprove")}</label>
            <button type="button" className="gemini-helper-live-target" disabled={state !== "idle"}
              title={chatWriteApproval.target || t("live.allAllowed")}
              onClick={() => chooseWriteApprovalTarget(plugin.app, plugin.settings.aiVaultToolAllowedFolders, target => onWriteApprovalChange({ ...chatWriteApproval, target }))}>
              {t("live.approvalTarget", { target: chatWriteApproval.target || t("live.allAllowed") })}
            </button>
          </div>}
          <div className="gemini-helper-live-options">
            <label>{t("settings.webSearch")}<select value={webSearch} disabled={state !== "idle"} onChange={event => setWebSearch((event.target as HTMLInputElement).value as LiveSearchProvider | "none")}>
              <option value="none">{t("live.noRag")}</option>
              {searchSupported && <option value="google">Google Search</option>}
              <option value="tavily">Tavily</option>
              <option value="brave">Brave Search</option>
            </select></label>
            {ragNames.length > 0 && <label>RAG<select aria-label="RAG" value={ragName} disabled={state !== "idle"} onChange={event => { setRagName((event.target as HTMLInputElement).value); setRagReport(null); }}><option value="">{t("live.noRag")}</option>{ragNames.map(name => <option key={name}>{name}</option>)}</select></label>}
          </div>
          {missingSearchKey && <p className="gemini-helper-live-description">{t("live.searchKeyRequired", { provider: externalProvider === "tavily" ? "Tavily" : "Brave Search" })}</p>}
          {ragName && <p className="gemini-helper-live-description">{t("live.ragScope")}</p>}
        </>}
        <p className="gemini-helper-live-description">{t(useGoogleSearch ? "live.webSearchHistory" : historyEnabled ? "live.historySaved" : "live.historyDisabled")}</p>
        {report}
      </div>
      <div className="gemini-helper-live-actions">
        <button type="button" className="mod-cta" disabled={refreshingDevices || missingSearchKey} onClick={start}>{t("live.start")}</button>
        <button type="button" onClick={closeSetup}>{t("common.cancel")}</button>
      </div>
    </div>
  </div>, document.body)}
  </>;
}
