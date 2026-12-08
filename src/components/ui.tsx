import React from "react";
import { X } from "lucide-react";
import { statusTone } from "@/lib/utils";

export const btnPrimary = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-ink/85 active:scale-[.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 disabled:opacity-50";
export const btnGhost = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-[15px] font-semibold text-ink transition hover:bg-black/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 disabled:opacity-50";
export const btnDark = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 disabled:opacity-50";
export const inputCls = "min-h-[48px] w-full rounded-lg border border-line bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25";
export const labelCls = "block text-[13px] font-medium text-ink mb-1.5";
export const cardCls = "rounded-xl border border-line bg-white shadow-soft";

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusTone[String(children)] || "bg-black/[0.03] text-ink border-line"}`}>{children}</span>;
}
export function PageHead({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brass">{eyebrow}</p>}
      <h1 className="mt-2.5 font-display text-[32px] leading-[1.08] font-semibold tracking-tight text-ink sm:text-4xl">{title}</h1>
      {sub && <p className="mt-3 text-[15px] leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}
export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <div><label className={labelCls}>{label}</label>{children}{error && <p className="mt-1.5 text-xs text-red-700" role="alert">{error}</p>}</div>;
}
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close dialog" className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-card sm:rounded-xl sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-display text-xl font-semibold tracking-tight text-ink">{title}</h2>
          <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink hover:bg-black/[0.04]" aria-label="Close"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Empty({ title, body }: { title: string; body: string }) {
  return <div className="rounded-xl border border-dashed border-line bg-white/70 p-8 text-center"><p className="font-display text-lg font-semibold text-ink">{title}</p><p className="mt-2 text-sm text-muted">{body}</p></div>;
}
export function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return <div className={cardCls + " p-4 sm:p-5"}><p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{label}</p><p className="mt-1.5 font-display text-[26px] leading-none font-semibold tracking-tight text-ink">{value}</p>{sub && <p className="mt-1.5 text-xs text-muted">{sub}</p>}</div>;
}
export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div role="status" className="fixed bottom-[88px] left-1/2 z-[60] w-[min(92vw,480px)] -translate-x-1/2 rounded-lg bg-ink px-4 py-3 text-center text-sm text-white shadow-card lg:bottom-6">{msg}</div>;
}
