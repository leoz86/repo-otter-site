import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useI18n } from "../i18n";

interface ToastItem {
  id: number;
  message: string;
  visible: boolean;
}

interface ToastValue {
  showToast: (message: string) => void;
  copyText: (text: string) => void;
}

const ToastContext = createContext<ToastValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const showToast = useCallback((message: string) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev, { id, message, visible: false }]);

    requestAnimationFrame(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, visible: true } : t)));
    });

    window.setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, visible: false } : t)));
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 2600);
  }, []);

  const copyText = useCallback(
    (text: string) => {
      const onSuccess = () =>
        showToast(lang === "zh" ? `已复制到剪贴板: ${text}` : `Copied: ${text}`);

      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(onSuccess)
          .catch(() => fallbackCopy(text, onSuccess, () => showToast("Copy failed")));
      } else {
        fallbackCopy(text, onSuccess, () => showToast("Copy failed"));
      }
    },
    [lang, showToast],
  );

  const value = useMemo(() => ({ showToast, copyText }), [showToast, copyText]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        id="toast-container"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-mono shadow-xl border border-zinc-700 transition-all duration-300 ${
              toast.visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function fallbackCopy(text: string, onOk: () => void, onErr: () => void) {
  const el = document.createElement("textarea");
  el.value = text;
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand("copy");
    onOk();
  } catch {
    onErr();
  }
  document.body.removeChild(el);
}

export function useToast(): ToastValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
