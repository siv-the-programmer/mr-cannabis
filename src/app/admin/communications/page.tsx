"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { cardCls, Empty, Badge } from "@/components/ui";
import { fmtDateTime } from "@/lib/utils";

export default function AdminCommunications() {
  const { db } = useDemo();
  const [q, setQ] = useState("");
  const list = db.communications.filter(c => `${c.customer} ${c.reference} ${c.type}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-5">
      <div><h2 className="font-serif text-3xl text-cream">Communications</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted2">A local record of demo communication events. This system does not send email or WhatsApp messages — records are created when a portal enquiry is prepared, and delivery happens only when the customer presses Send in WhatsApp.</p></div>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search customer, reference or type…" aria-label="Search communications" className="w-full max-w-md rounded-full border border-line bg-charcoal/70 px-5 py-3 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none" />
      {list.length === 0 ? <Empty title="No communication records match" body="Records appear here when members prepare enquiries in the demo." /> :
      <div className="space-y-3">{list.map(c => (
        <article key={c.id} className={`${cardCls} p-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-medium text-cream">{c.customer} <span className="font-mono text-xs text-sage ml-2">{c.reference}</span></h3><Badge>{c.status}</Badge></div>
          <p className="mt-1 text-sm text-muted2">{c.type} · {fmtDateTime(c.date)}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted2">{c.notes}</p>
        </article>))}</div>}
    </div>
  );
}
