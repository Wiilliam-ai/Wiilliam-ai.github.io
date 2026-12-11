"use client";

import { useEffect } from "react";

type Props = {
  open: boolean;
  variant: "success" | "error";
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
  duration?: number;
};

// Alerta flotante con el estilo del sitio. Se cierra sola a los pocos segundos.
export default function Toast({ open, variant, title, message, closeLabel, onClose, duration = 6000 }: Props) {
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(onClose, duration);
    return () => clearTimeout(id);
  }, [open, duration, onClose]);

  const ok = variant === "success";

  return (
    <div
      role={ok ? "status" : "alert"}
      aria-live={ok ? "polite" : "assertive"}
      className={`fixed inset-x-4 bottom-6 z-50 mx-auto max-w-sm transition-all duration-300 ease-out sm:inset-x-auto sm:right-6 ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div
        className={`relative flex gap-4 overflow-hidden rounded-xl border bg-superficie/95 p-4 pr-10 shadow-2xl shadow-black/40 backdrop-blur ${
          ok ? "border-acento/50" : "border-red-400/50"
        }`}
      >
        <span
          className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full ${
            ok ? "bg-acento/15 text-acento" : "bg-red-400/15 text-red-400"
          }`}
          aria-hidden
        >
          {ok ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v5M12 16.5v.5" /></svg>
          )}
        </span>
        <div>
          <p className="font-display text-sm font-semibold text-texto">{title}</p>
          <p className="mt-1 text-sm leading-5">{message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute right-3 top-3 rounded p-1 text-texto-2 transition-colors hover:text-texto"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
        {open && (
          <span
            aria-hidden
            className={`absolute bottom-0 left-0 h-0.5 ${ok ? "bg-acento" : "bg-red-400"}`}
            style={{ animation: `toast-progress ${duration}ms linear forwards` }}
          />
        )}
      </div>
    </div>
  );
}
