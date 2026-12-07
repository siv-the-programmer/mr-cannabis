"use client";
import { useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, Modal, Empty, btnDark, Toast } from "@/components/ui";
import { fmtR, fmtDateTime, waLink } from "@/lib/utils";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { MessageCircle } from "lucide-react";

const STATUSES: EnquiryStatus[] = ["New", "Reviewing", "Responded", "Closed"];
export default function AdminEnquiries() {
  const { db, setDB } = useDemo();
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState<Enquiry | null>(null);
  const [note, setNote] = useState(""); const [toast, setToast] = useState<string | null>(null);
  const list = db.enquiries.filter(e => filter === "All" || e.status === filter);
  const current = sel ? db.enquiries.find(e => e.id === sel.id) : null;
  const setStatus = (id: string, s: EnquiryStatus) => { setDB(d => { const e = d.enquiries.find(x => x.id === id); if (e) { e.status = s; const c = d.communications.find(x => x.reference === e.ref); if (c) c.status = s; } return d; }); setToast(`Enquiry marked ${s}.`); setTimeout(() => setToast(null), 3000); };
  return (
    <div className="space-y-5">
      <div><h2 className="font-serif text-3xl text-cream">Customer Enquiries</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted2">Demo enquiries recorded in the portal before the WhatsApp handoff. This list does <strong className="text-cream">not</strong> confirm WhatsApp delivery — the customer must press Send in WhatsApp.</p></div>
      <div className="flex flex-wrap gap-2">{["All", ...STATUSES].map(s => <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm font-medium ${filter === s ? "bg-sage text-forest" : "border border-line text-cream hover:bg-white/5"}`}>{s} ({s === "All" ? db.enquiries.length : db.enquiries.filter(e => e.status === s).length})</button>)}</div>
      {list.length === 0 ? <Empty title="No enquiries here" body="Prepare an enquiry from the menu as a member and it will appear instantly." /> :
      <div className={cardCls + " overflow-x-auto"}><table className="w-full min-w-[820px] text-left text-sm">
        <thead><tr className="border-b border-line text-xs uppercase tracking-wider text-muted2">{["Reference", "Customer", "Membership", "Date", "Selection", "Status", ""].map((h, i) => <th key={i} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{list.map(e => (
          <tr key={e.id} className="border-b border-line/60 hover:bg-white/[0.03]">
            <td className="px-4 py-3.5 font-mono text-sage">{e.ref}</td>
            <td className="px-4 py-3.5"><button onClick={() => setSel(e)} className="font-medium text-cream hover:text-sage">{e.customerName}</button><span className="block text-xs text-muted2">{e.phone}</span></td>
            <td className="px-4 py-3.5 font-mono text-muted2">{e.membershipNumber ?? "—"}</td>
            <td className="px-4 py-3.5 text-muted2">{fmtDateTime(e.date)}</td>
            <td className="px-4 py-3.5 text-muted2">{e.items.map(i => i.name).join(", ")}</td>
            <td className="px-4 py-3.5"><Badge>{e.status}</Badge></td>
            <td className="px-4 py-3.5"><button onClick={() => setSel(e)} className={btnDark + " px-3 py-1.5 text-xs"}>Open</button></td>
          </tr>))}</tbody>
      </table></div>}
      <Modal open={!!current} onClose={() => setSel(null)} title={current ? `Enquiry ${current.ref}` : ""}>
        {current && <div className="space-y-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2"><span className="text-muted2">{current.customerName} · {current.membershipNumber ?? "No membership number"} · {current.memberId ?? ""}</span><Badge>{current.status}</Badge></div>
          <p className="text-xs text-muted2">{current.source} · {fmtDateTime(current.date)} · {current.phone} · {current.email}</p>
          <ul className="space-y-2">{current.items.map((i, idx) => <li key={idx} className="flex justify-between rounded-xl border border-line px-4 py-2.5"><span className="text-cream">{i.name} × {i.qty}</span><span className="text-sage">{fmtR(i.price * i.qty)}</span></li>)}</ul>
          <p className="font-semibold text-cream">Advertised total: <span className="text-sage">{fmtR(current.items.reduce((s, i) => s + i.price * i.qty, 0))}</span></p>
          {current.note && <p className="text-muted2"><strong className="text-cream">Customer note:</strong> {current.note}</p>}
          <div><label className="block text-xs font-semibold uppercase tracking-wider text-sage mb-2">Update status</label>
            <div className="flex flex-wrap gap-2">{STATUSES.map(s => <button key={s} onClick={() => setStatus(current.id, s)} className={`rounded-full px-4 py-2 text-xs font-semibold ${current.status === s ? "bg-sage text-forest" : "border border-line text-cream hover:bg-white/5"}`}>{s}</button>)}</div></div>
          <form onSubmit={e => { e.preventDefault(); if (!note.trim()) return; setDB(d => { const en = d.enquiries.find(x => x.id === current.id); if (en) en.adminNotes.push({ date: new Date().toISOString(), text: note.trim() }); return d; }); setNote(""); setToast("Note added to enquiry."); setTimeout(() => setToast(null), 3000); }}>
            <label htmlFor="enq-note" className="block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5">Admin notes</label>
            <div className="flex gap-2"><input id="enq-note" className="w-full rounded-xl border border-line bg-charcoal/70 px-4 py-2.5 text-cream focus:border-sage focus:outline-none" value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note…" /><button type="submit" className={btnDark + " shrink-0"}>Add note</button></div>
          </form>
          {current.adminNotes.length > 0 && <ul className="space-y-2">{current.adminNotes.map((n, i) => <li key={i} className="rounded-xl border border-line px-4 py-2.5 text-muted2">{n.text}<span className="block text-xs">{fmtDateTime(n.date)}</span></li>)}</ul>}
          <div className="flex flex-wrap gap-2 pt-1">
            <a href={waLink(db.settings.whatsappIntl, `Hello ${current.customerName.split(" ")[0]}, this is Mr Cannabis regarding your enquiry ${current.ref}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-sage/50 px-5 py-2.5 font-semibold text-sage hover:bg-white/5"><MessageCircle className="h-4 w-4" />Reply via WhatsApp (you press Send)</a>
            <Link href={`/admin/members/${current.memberDbId}`} className="rounded-full border border-line px-5 py-2.5 font-semibold text-cream hover:bg-white/5">View member profile</Link>
          </div>
        </div>}
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
