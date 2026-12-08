"use client";
import { useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, Modal, Empty, btnDark, Toast } from "@/components/ui";
import { fmtR, fmtDateTime, waLink } from "@/lib/utils";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { MessageCircle, ScanLine, Truck } from "lucide-react";

const STATUSES: EnquiryStatus[] = ["New", "Reviewing", "Responded", "Closed"];
const ALL_STATUSES: EnquiryStatus[] = ["New", "Reviewing", "Responded", "Out for delivery", "Delivered", "Closed"];
export default function AdminEnquiries() {
  const { db, setDB, dispatchEnquiry } = useDemo();
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState<Enquiry | null>(null);
  const [note, setNote] = useState(""); const [toast, setToast] = useState<string | null>(null);
  const list = db.enquiries.filter(e => filter === "All" || e.status === filter);
  const current = sel ? db.enquiries.find(e => e.id === sel.id) : null;
  const setStatus = (id: string, s: EnquiryStatus) => { setDB(d => { const e = d.enquiries.find(x => x.id === id); if (e) { e.status = s; const c = d.communications.find(x => x.reference === e.ref); if (c) c.status = s; } return d; }); setToast(`Enquiry marked ${s}.`); setTimeout(() => setToast(null), 3000); };
  return (
    <div className="space-y-5">
      <div><h2 className="font-display text-3xl text-ink">Customer Enquiries</h2>
      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">Enquiries recorded in the portal before the WhatsApp handoff — the member presses Send in WhatsApp themselves. Dispatch an enquiry, then verify the handover by scanning the member&apos;s QR in <Link href="/admin/deliveries" className="font-medium text-brass underline">Deliveries</Link>.</p></div>
      <div className="flex flex-wrap gap-2">{["All", ...ALL_STATUSES].map(s => <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm font-medium ${filter === s ? "bg-ink text-white" : "border border-line text-ink hover:bg-black/[0.04]"}`}>{s} ({s === "All" ? db.enquiries.length : db.enquiries.filter(e => e.status === s).length})</button>)}</div>
      {list.length === 0 ? <Empty title="No enquiries here" body="Prepare an enquiry from the menu as a member and it will appear instantly." /> :
      <div className={cardCls + " overflow-x-auto"}><table className="w-full min-w-[820px] text-left text-sm">
        <thead><tr className="border-b border-line text-xs uppercase tracking-wider text-muted">{["Reference", "Customer", "Membership", "Date", "Selection", "Status", ""].map((h, i) => <th key={i} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{list.map(e => (
          <tr key={e.id} className="border-b border-line/60 hover:bg-black/[0.02]">
            <td className="px-4 py-3.5 font-mono text-brass">{e.ref}</td>
            <td className="px-4 py-3.5"><button onClick={() => setSel(e)} className="font-medium text-ink hover:text-brass">{e.customerName}</button><span className="block text-xs text-muted">{e.phone}</span></td>
            <td className="px-4 py-3.5 font-mono text-muted">{e.membershipNumber ?? "—"}</td>
            <td className="px-4 py-3.5 text-muted">{fmtDateTime(e.date)}</td>
            <td className="px-4 py-3.5 text-muted">{e.items.map(i => i.name).join(", ")}</td>
            <td className="px-4 py-3.5"><Badge>{e.status}</Badge></td>
            <td className="px-4 py-3.5"><button onClick={() => setSel(e)} className={btnDark + " px-3 py-1.5 text-xs"}>Open</button></td>
          </tr>))}</tbody>
      </table></div>}
      <Modal open={!!current} onClose={() => setSel(null)} title={current ? `Enquiry ${current.ref}` : ""}>
        {current && <div className="space-y-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2"><span className="text-muted">{current.customerName} · {current.membershipNumber ?? "No membership number"} · {current.memberId ?? ""}</span><Badge>{current.status}</Badge></div>
          <p className="text-xs text-muted">{current.source} · {fmtDateTime(current.date)} · {current.phone} · {current.email}</p>
          <ul className="space-y-2">{current.items.map((i, idx) => <li key={idx} className="flex justify-between rounded-xl border border-line px-4 py-2.5"><span className="text-ink">{i.name} × {i.qty}</span><span className="text-brass">{fmtR(i.price * i.qty)}</span></li>)}</ul>
          <p className="font-semibold text-ink">Advertised total: <span className="text-brass">{fmtR(current.items.reduce((s, i) => s + i.price * i.qty, 0))}</span></p>
          {current.note && <p className="text-muted"><strong className="text-ink">Customer note:</strong> {current.note}</p>}
          {current.status !== "Delivered" && (
            <div className="rounded-xl border border-line bg-paper p-4">
              <p className="inline-flex items-center gap-2 font-semibold text-ink"><Truck className="h-4 w-4 text-brass" />Delivery</p>
              {current.status === "Out for delivery" ? (
                <p className="mt-1.5 text-sm leading-relaxed text-muted">Out for delivery{current.delivery?.dispatchedAt ? ` since ${fmtDateTime(current.delivery.dispatchedAt)}` : ""}. At the door, scan the member&apos;s card QR or the delivery QR in their portal. <Link href="/admin/deliveries" className="font-medium text-ink underline">Open the QR scanner →</Link></p>
              ) : (
                <><p className="mt-1.5 text-sm leading-relaxed text-muted">Dispatch this enquiry, then verify the handover by scanning the member&apos;s QR at delivery.</p>
                <button onClick={() => { dispatchEnquiry(current.id, "Mr Cannabis Owner"); setToast("Enquiry marked Out for delivery — the member has been notified to show their QR."); setTimeout(() => setToast(null), 3200); }} className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/85"><Truck className="h-4 w-4" />Mark out for delivery</button></>
              )}
            </div>
          )}
          {current.status === "Delivered" && current.delivery && (
            <div className="rounded-xl border border-line bg-paper p-4 text-sm text-muted">
              <p className="inline-flex items-center gap-2 font-semibold text-ink"><ScanLine className="h-4 w-4 text-brass" />Delivery completed</p>
              <p className="mt-1.5">{fmtDateTime(current.delivery.deliveredAt || "")} · {current.delivery.verifiedVia || "QR scan"}{current.delivery.deliveredBy ? ` · ${current.delivery.deliveredBy}` : ""}</p>
              <p>{current.delivery.gps ? `GPS ${current.delivery.gps.lat.toFixed(5)}, ${current.delivery.gps.lng.toFixed(5)} (±${Math.round(current.delivery.gps.accuracyM)} m)` : current.delivery.gpsNote || "No GPS fix recorded."}</p>
            </div>
          )}
          <div><label className="block text-xs font-semibold uppercase tracking-wider text-brass mb-2">Update status</label>
            <div className="flex flex-wrap gap-2">{STATUSES.map(s => <button key={s} onClick={() => setStatus(current.id, s)} className={`rounded-full px-4 py-2 text-xs font-semibold ${current.status === s ? "bg-ink text-white" : "border border-line text-ink hover:bg-black/[0.04]"}`}>{s}</button>)}</div></div>
          <form onSubmit={e => { e.preventDefault(); if (!note.trim()) return; setDB(d => { const en = d.enquiries.find(x => x.id === current.id); if (en) en.adminNotes.push({ date: new Date().toISOString(), text: note.trim() }); return d; }); setNote(""); setToast("Note added to enquiry."); setTimeout(() => setToast(null), 3000); }}>
            <label htmlFor="enq-note" className="block text-xs font-semibold uppercase tracking-wider text-brass mb-1.5">Admin notes</label>
            <div className="flex gap-2"><input id="enq-note" className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-ink focus:border-brass focus:outline-none" value={note} onChange={e => setNote(e.target.value)} placeholder="Add a note…" /><button type="submit" className={btnDark + " shrink-0"}>Add note</button></div>
          </form>
          {current.adminNotes.length > 0 && <ul className="space-y-2">{current.adminNotes.map((n, i) => <li key={i} className="rounded-xl border border-line px-4 py-2.5 text-muted">{n.text}<span className="block text-xs">{fmtDateTime(n.date)}</span></li>)}</ul>}
          <div className="flex flex-wrap gap-2 pt-1">
            <a href={waLink(db.settings.whatsappIntl, `Hello ${current.customerName.split(" ")[0]}, this is Mr Cannabis regarding your enquiry ${current.ref}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brass/50 px-5 py-2.5 font-semibold text-brass hover:bg-black/[0.04]"><MessageCircle className="h-4 w-4" />Reply via WhatsApp (you press Send)</a>
            <Link href={`/admin/members/${current.memberDbId}`} className="rounded-full border border-line px-5 py-2.5 font-semibold text-ink hover:bg-black/[0.04]">View member profile</Link>
          </div>
        </div>}
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
