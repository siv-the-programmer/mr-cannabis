"use client";
import { useEffect, useState } from "react";
import { useDemo } from "@/lib/store";
import { cardCls, btnPrimary, inputCls, labelCls, Toast, Badge } from "@/components/ui";
import { Check } from "lucide-react";

/** Mr Cannabis has exactly one plan — the Membership Plan. This screen edits that single plan. */
export default function AdminPlans() {
  const { db, setDB } = useDemo();
  const plan = db.plans.find(p => p.id === "club") || db.plans[0];
  const memberCount = db.members.length;
  const [f, setF] = useState({ displayPrice: "To be confirmed", description: "", benefits: "", enabled: true });
  const [toast, setToast] = useState<string | null>(null);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3200); };

  useEffect(() => {
    if (plan) setF({ displayPrice: plan.displayPrice, description: plan.description, benefits: plan.benefits.join("\n"), enabled: plan.enabled });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan?.id]);

  const save = (e: React.FormEvent) => {
    e.preventDefault(); if (!plan) return;
    const benefits = f.benefits.split("\n").map(x => x.trim()).filter(Boolean);
    setDB(d => {
      const p = d.plans.find(x => x.id === "club") || d.plans[0];
      if (p) Object.assign(p, { id: "club", name: "Membership Plan", description: f.description.trim(), displayPrice: f.displayPrice.trim() || "To be confirmed", benefits, enabled: f.enabled, featured: true });
      d.plans = d.plans.filter(x => x.id === "club");
      d.members.forEach(m => { m.planId = "club"; });
      return d;
    });
    flash("Membership Plan saved — the public Membership page reflects it immediately.");
  };

  if (!plan) return <p className="text-sm text-muted">No plan found. Reset site data in Settings to restore the Membership Plan.</p>;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-3xl">Membership Plan</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">Mr Cannabis has one plan. Everyone is on the Membership Plan — edit its price wording, description and benefits here. Do not publish a price until the business confirms it.</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <article className={cardCls + " p-6"}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">Membership Plan</h3>
            <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${plan.enabled ? "bg-[#E7EBE3] text-[#33402C]" : "bg-black/[0.05] text-muted"}`}>{plan.enabled ? "Enabled" : "Disabled"}</span>
          </div>
          <p className="mt-1 font-semibold text-brass">{plan.displayPrice}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink/90">{plan.benefits.map(b => <li key={b} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />{b}</li>)}</ul>
          <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{memberCount} member(s) on the Membership Plan</p>
        </article>

        <form onSubmit={save} className={cardCls + " space-y-4 p-6"}>
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Edit Membership Plan</h3>
          <div>
            <label className={labelCls} htmlFor="pl-name">Plan name</label>
            <input id="pl-name" className={inputCls + " bg-paper text-muted"} value="Membership Plan" disabled aria-describedby="pl-name-note" />
            <p id="pl-name-note" className="mt-1 text-xs text-muted">There is one plan only, so the name is fixed.</p>
          </div>
          <div><label className={labelCls} htmlFor="pl-price">Display price</label><input id="pl-price" className={inputCls} value={f.displayPrice} onChange={e => setF({ ...f, displayPrice: e.target.value })} placeholder="To be confirmed" /></div>
          <div><label className={labelCls} htmlFor="pl-desc">Description</label><textarea id="pl-desc" rows={3} className={inputCls} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></div>
          <div><label className={labelCls} htmlFor="pl-ben">Benefits (one per line)</label><textarea id="pl-ben" rows={5} className={inputCls} value={f.benefits} onChange={e => setF({ ...f, benefits: e.target.value })} /></div>
          <label className="flex min-h-[44px] items-center gap-2.5 text-sm text-ink">
            <input type="checkbox" checked={f.enabled} onChange={e => setF({ ...f, enabled: e.target.checked })} className="h-5 w-5 rounded accent-[#141412]" />
            Enabled — visible on the public Membership page
          </label>
          <button type="submit" className={btnPrimary}>Save Membership Plan</button>
          <Badge>Single plan</Badge>
        </form>
      </div>
      <p className="text-xs text-muted">If disabled, the plan is hidden from the public Membership page; existing members keep their account and card.</p>
      <Toast msg={toast} />
    </div>
  );
}
