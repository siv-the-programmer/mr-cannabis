"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { cardCls, Badge, btnPrimary, Modal, inputCls, labelCls, Toast } from "@/components/ui";
import type { Plan } from "@/lib/types";
import { Plus, Pencil } from "lucide-react";

export default function AdminPlans() {
  const { db, setDB } = useDemo();
  const [editing, setEditing] = useState<Plan | "new" | null>(null);
  const [f, setF] = useState({ name: "", description: "", displayPrice: "To be confirmed", benefits: "", enabled: true });
  const [toast, setToast] = useState<string | null>(null);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3200); };
  const open = (p: Plan | "new") => { setEditing(p); setF(p === "new" ? { name: "", description: "", displayPrice: "To be confirmed", benefits: "", enabled: true } : { name: p.name, description: p.description, displayPrice: p.displayPrice, benefits: p.benefits.join("\n"), enabled: p.enabled }); };
  const save = (e: React.FormEvent) => { e.preventDefault(); if (!f.name.trim()) return;
    const benefits = f.benefits.split("\n").map(x => x.trim()).filter(Boolean);
    setDB(d => {
      if (editing === "new") d.plans.push({ id: `plan-${Date.now()}`, name: f.name.trim(), description: f.description.trim(), displayPrice: f.displayPrice.trim() || "To be confirmed", benefits, enabled: f.enabled });
      else { const p = d.plans.find(x => x.id === (editing as Plan).id); if (p) Object.assign(p, { name: f.name.trim(), description: f.description.trim(), displayPrice: f.displayPrice.trim(), benefits, enabled: f.enabled }); }
      return d; });
    setEditing(null); flash("Plan saved — the public Membership page reflects it immediately.");
  };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-3xl text-cream">Membership Plans</h2><p className="mt-1 text-sm text-muted2">Editable demo plans. Do not publish prices or benefits until the business confirms them.</p></div>
        <button onClick={() => open("new")} className={btnPrimary}><Plus className="h-4 w-4" />Create plan</button></div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {db.plans.map(p => (
          <article key={p.id} className={cardCls + " p-6"}>
            <div className="flex items-center justify-between gap-2"><h3 className="font-serif text-xl text-cream">{p.name}</h3><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${p.enabled ? "bg-emerald-900/60 text-emerald-200" : "bg-zinc-800 text-zinc-300"}`}>{p.enabled ? "Enabled" : "Disabled"}</span></div>
            <p className="mt-1 font-semibold text-sage">{p.displayPrice}</p>
            <p className="mt-2 text-sm text-muted2 leading-relaxed">{p.description}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-cream/90">{p.benefits.map(b => <li key={b}>✓ {b}</li>)}</ul>
            <p className="mt-4 text-xs text-muted2">{db.members.filter(m => m.planId === p.id).length} member(s) on this plan (demo)</p>
            <button onClick={() => open(p)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-white/5"><Pencil className="h-4 w-4" />Edit plan</button>
          </article>))}
      </div>
      <p className="text-xs text-muted2">Disabled plans are hidden from the public Membership page but existing demo members keep their assignment.</p>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === "new" ? "Create membership plan" : "Edit membership plan"}>
        <form onSubmit={save} className="space-y-4">
          <div><label className={labelCls} htmlFor="pl-name">Plan name *</label><input id="pl-name" className={inputCls} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} required /></div>
          <div><label className={labelCls} htmlFor="pl-price">Display price</label><input id="pl-price" className={inputCls} value={f.displayPrice} onChange={e => setF({ ...f, displayPrice: e.target.value })} placeholder="To be confirmed" /></div>
          <div><label className={labelCls} htmlFor="pl-desc">Description</label><textarea id="pl-desc" rows={3} className={inputCls} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></div>
          <div><label className={labelCls} htmlFor="pl-ben">Benefits (one per line)</label><textarea id="pl-ben" rows={4} className={inputCls} value={f.benefits} onChange={e => setF({ ...f, benefits: e.target.value })} /></div>
          <label className="flex items-center gap-2 text-sm text-cream"><input type="checkbox" checked={f.enabled} onChange={e => setF({ ...f, enabled: e.target.checked })} className="h-4 w-4 accent-[#A5CE8B]" />Enabled (visible on public Membership page)</label>
          <button type="submit" className={btnPrimary}>Save plan</button>
        </form>
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
