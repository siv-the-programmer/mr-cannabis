import React from "react";
import { statusTone } from "@/lib/utils";

export const btnPrimary = "inline-flex items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-forest transition hover:bg-sagelight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:opacity-50";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-sage/40 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:opacity-50";
export const btnDark = "inline-flex items-center justify-center gap-2 rounded-full bg-emerald2 px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-moss focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:opacity-50";
export const inputCls = "w-full rounded-xl border border-line bg-charcoal/70 px-4 py-3 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/30";
export const labelCls = "block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5";
export const cardCls = "rounded-2xl border border-line bg-pine/80 shadow-soft";

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusTone[String(children)] || "bg-white/5 text-cream border-line"}`}>{children}</span>;
}
export function PageHead({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">{eyebrow}</p>}
      <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-cream">{title}</h1>
      {sub && <p className="mt-4 text-muted2 leading-relaxed">{sub}</p>}
    </div>
  );
}
export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <div><label className={labelCls}>{label}</label>{children}{error && <p className="mt-1.5 text-xs text-red-300" role="alert">{error}</p>}</div>;
}
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <button aria-label="Close dialog" className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-pine p-6 shadow-card">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="font-serif text-2xl text-cream">{title}</h2>
          <button onClick={onClose} className="rounded-full border border-line px-3 py-1 text-sm text-cream hover:bg-white/5" aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Empty({ title, body }: { title: string; body: string }) {
  return <div className="rounded-2xl border border-dashed border-line p-8 text-center"><p className="font-serif text-xl text-cream">{title}</p><p className="mt-2 text-sm text-muted2">{body}</p></div>;
}
export function Stat({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) {
  return <div className={cardCls + " p-5"}><p className="text-xs uppercase tracking-wider text-muted2">{label}</p><p className="mt-2 font-serif text-3xl text-cream">{value}</p>{sub && <p className="mt-1 text-xs text-sage">{sub}</p>}</div>;
}
export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div role="status" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-sage/50 bg-forest px-5 py-3 text-sm text-cream shadow-card">{msg}</div>;
}
