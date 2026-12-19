import { useCallback, useEffect, useRef, useState, type Dispatch, type RefObject, type SetStateAction } from "preact/compat";
import type { GeminiHelperPlugin } from "src/plugin";
import { ChatView } from "../../ChatView";

export function useChatSelection(
  plugin: GeminiHelperPlugin,
  textareaRef: RefObject<HTMLTextAreaElement>,
  setInput: Dispatch<SetStateAction<string>>,
) {
  const [hasSelection, setHasSelection] = useState(false);
  const pendingView = useRef<ChatView | null>(null);

  const prefillSelection = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea || !pendingView.current?.containerEl.contains(textarea)) return;
    pendingView.current = null;
    setInput(draft => draft || "{selection} ");
  }, [textareaRef, setInput]);

  useEffect(() => {
    const workspace = plugin.app.workspace;
    const update = () => {
      const view = workspace.getActiveViewOfType(ChatView);
      // A fresh capture has a location. Cached text can survive deselection.
      pendingView.current = view && plugin.getSelectionLocation() ? view : null;
      setHasSelection(!!pendingView.current);
      const textarea = textareaRef.current;
      if (textarea && textarea.ownerDocument.activeElement === textarea) prefillSelection();
    };
    const event = workspace.on("active-leaf-change", update);
    update();
    return () => workspace.offref(event);
  }, [plugin, textareaRef, prefillSelection]);

  return { hasSelection, prefillSelection };
}
