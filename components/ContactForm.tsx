"use client";

import { useCallback, useState, type FormEvent } from "react";
import Toast from "@/components/Toast";
import { contact, type Dictionary } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [reason, setReason] = useState(t.reasons[0]);
  const closeToast = useCallback(() => setStatus("idle"), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", contact.web3formsKey);
    data.append("subject", `Portafolio · ${reason} · ${data.get("name") ?? ""}`);
    data.append("from_name", "Portafolio William Castro");
    data.append("motivo", reason);

    setStatus("sending");
    try {
      if (!contact.web3formsKey) throw new Error("Falta NEXT_PUBLIC_WEB3FORMS_KEY");
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = (await res.json()) as { success?: boolean };
      if (!json.success) throw new Error("web3forms");
      form.reset();
      setReason(t.reasons[0]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-2 w-full rounded-lg border border-borde bg-fondo px-4 py-3 text-sm text-texto outline-none transition-colors placeholder:text-texto-2/60 focus:border-acento";
  const label = "font-mono text-xs uppercase tracking-wide";

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-xl border border-borde bg-superficie/60 p-6">
      {/* Campo trampa anti-spam de Web3Forms: debe quedar vacío */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>{t.name}</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className={label}>{t.email}</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>

      <fieldset>
        <legend className={label}>{t.reason}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {t.reasons.map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => setReason(r)}
              aria-pressed={reason === r}
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                reason === r
                  ? "border-acento bg-acento text-fondo"
                  : "border-acento/35 bg-etiqueta text-acento hover:border-acento"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className={label}>{t.message}</span>
        <textarea name="message" required rows={5} className={field} />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-lg bg-acento px-6 py-3 text-sm font-medium text-fondo transition-colors hover:bg-[#d8b773] disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.send}
        </button>

      </div>
      <Toast
        open={status === "sent" || status === "error"}
        variant={status === "error" ? "error" : "success"}
        title={status === "error" ? t.errorTitle : t.sentTitle}
        message={status === "error" ? t.error : t.sent}
        closeLabel={t.close}
        onClose={closeToast}
      />
    </form>
  );
}
