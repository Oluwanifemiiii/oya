"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Icon } from "./Icon";

type Toast = { id: number; message: string; tone?: "default" | "error"; action?: { label: string; onClick: () => void } };
const Ctx = createContext<(t: Omit<Toast, "id">) => void>(() => {});

/** Bottom of screen above the tab bar, 4 seconds, slide up 160ms. */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const next = useRef(0);
  const show = useCallback((t: Omit<Toast, "id">) => {
    const id = ++next.current;
    setToasts((all) => [...all.slice(-1), { ...t, id }]);
    setTimeout(() => setToasts((all) => all.filter((x) => x.id !== id)), 4000);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[88px] z-50 mx-auto flex max-w-md flex-col gap-2 px-4">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto flex animate-toast-in items-center gap-3 rounded-[10px] bg-surface-3 px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
            {t.tone === "error" && <Icon name="alert" size={20} className="text-error" />}
            <span className="flex-1 text-sm">{t.message}</span>
            {t.action && (
              <button type="button" onClick={t.action.onClick} className="h-11 px-2 text-sm font-semibold text-oya-text">{t.action.label}</button>
            )}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
