"use client";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { cardCls, btnPrimary } from "@/components/ui";
import { fmtR } from "@/lib/utils";
import { useState } from "react";
import { Plus } from "lucide-react";

/** Guided enquiry builder (also available from the Menu page basket). */
export default function PortalEnquiry() {
  const { db, currentMember, createEnquiry } = useDemo();
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [note, setNote] = useState(""); const [ref, setRef] = useState<string | null>(null);
  if (!currentMember) return null;
  const items = Object.entries(basket).filter(([, q]) => q > 0).map(([id, qty]) => { const c = db.catalogue.find(x => x.id === id)!; return { name: c.name, price: c.price, qty }; });
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className="space-y-6">
      <div><h2 className="font-serif text-3xl text-cream">New catalogue enquiry</h2>
      <p className="mt-2 text-sm text-muted2">Your account details are added automatically ({currentMember.membershipNumber ?? "membership pending"}). Prepare the enquiry here, or use the <Link href="/menu" className="text-sage underline">Menu</Link> basket.</p></div>
      {ref ? <div className={cardCls + " p-7 text-center"}>
        <p className="font-serif text-2xl text-cream">Enquiry {ref} prepared</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted2">It is recorded in your history and in the admin demo. Open it from <Link href="/portal/history" className="text-sage underline">Enquiry History</Link> to copy the WhatsApp message or open WhatsApp and press Send.</p>
      </div> : <>
      <div className="grid gap-3 sm:grid-cols-2">
        {db.catalogue.map(c => (
          <div key={c.id} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-pine/80 px-4 py-3">
            <span className="text-sm"><span className="block font-medium text-cream">{c.name}</span><span className="text-muted2">{fmtR(c.price)}</span></span>
            <span className="flex items-center gap-2"><button aria-label={`Remove ${c.name}`} onClick={() => setBasket(b => ({ ...b, [c.id]: Math.max(0, (b[c.id] || 0) - 1) }))} className="rounded-full border border-line px-2.5 py-1">−</button><span className="w-6 text-center text-sm font-semibold">{basket[c.id] || 0}</span><button aria-label={`Add ${c.name}`} onClick={() => setBasket(b => ({ ...b, [c.id]: (b[c.id] || 0) + 1 }))} className="rounded-full border border-line p-1.5 hover:bg-white/5"><Plus className="h-4 w-4" /></button></span>
          </div>
        ))}
      </div>
      <div><label htmlFor="pq-note" className="block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5">Additional message</label>
        <textarea id="pq-note" rows={3} value={note} onChange={e => setNote(e.target.value)} className="w-full rounded-xl border border-line bg-charcoal/70 px-4 py-3 text-sm text-cream focus:border-sage focus:outline-none" placeholder="Optional note for Mr Cannabis…" /></div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-muted2">Advertised total: <strong className="text-sage">{fmtR(total)}</strong></span>
        <button disabled={items.length === 0} onClick={() => { const e = createEnquiry(items, note); setRef(e.ref); }} className={btnPrimary}>Prepare enquiry</button>
      </div>
      <p className="text-xs text-muted2">After preparing, open Enquiry History to open WhatsApp ({db.settings.whatsappDisplay}) with the pre-filled message — you must press Send yourself.</p>
      </>}
    </div>
  );
}
