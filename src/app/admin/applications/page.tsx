"use client";
import { useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, btnDark, Empty, Modal, Toast } from "@/components/ui";
import { fmtDate } from "@/lib/utils";
import type { Member } from "@/lib/types";

export default function AdminApplications() {
  const { db, approveMember, setMemberStatus, updateMember } = useDemo();
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState<Member | null>(null);
  const [note, setNote] = useState(""); const [reason, setReason] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3600); };
  const list = db.members.filter(m => filter === "All" || m.status === filter);
  const counts = ["Pending", "Under Review", "Approved", "Rejected", "Suspended"].map(s => ({ s, n: db.members.filter(m => m.status === s).length }));
  const current = sel ? db.members.find(m => m.id === sel.id) : null;
  return (
    <div className="space-y-5">
      <div><h2 className="font-serif text-3xl text-cream">Membership Applications</h2><p className="mt-1 text-sm text-muted2">Approve to issue a membership number, Member ID and digital card instantly in the customer portal.</p></div>
      <div className="flex flex-wrap gap-2">{["All", ...counts.map(c => c.s)].map(s => (
        <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-4 py-2 text-sm font-medium ${filter === s ? "bg-sage text-forest" : "border border-line text-cream hover:bg-white/5"}`}>{s}{s !== "All" ? ` (${counts.find(c => c.s === s)?.n})` : ` (${db.members.length})`}</button>))}
      </div>
      {list.length === 0 ? <Empty title="No applications in this filter" body="New registrations and demo seed applications will appear here." /> :
      <div className={cardCls + " overflow-x-auto"}><table className="w-full min-w-[760px] text-left text-sm">
        <thead><tr className="border-b border-line text-xs uppercase tracking-wider text-muted2">{["Applicant", "Application Ref", "Submitted", "Contact", "Status", "Actions"].map(h => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{list.map(m => (
          <tr key={m.id} className="border-b border-line/60 hover:bg-white/[0.03]">
            <td className="px-4 py-3.5"><button onClick={() => setSel(m)} className="font-medium text-cream hover:text-sage">{m.firstName} {m.lastName}</button><span className="block text-xs text-muted2">{m.city}</span></td>
            <td className="px-4 py-3.5 font-mono text-sage">{m.applicationRef}</td>
            <td className="px-4 py-3.5 text-muted2">{fmtDate(m.applicationDate)}</td>
            <td className="px-4 py-3.5 text-muted2">{m.email}<span className="block">{m.phone}</span></td>
            <td className="px-4 py-3.5"><Badge>{m.status}</Badge></td>
            <td className="px-4 py-3.5"><div className="flex flex-wrap gap-1.5">
              {m.status !== "Approved" && <button onClick={() => { approveMember(m.id); flash(`${m.firstName} approved — membership number issued.`); }} className="rounded-full bg-sage px-3 py-1.5 text-xs font-bold text-forest hover:bg-sagelight">Approve</button>}
              <button onClick={() => setSel(m)} className={btnDark + " px-3 py-1.5 text-xs"}>Review</button>
              <Link href={`/admin/members/${m.id}`} className="rounded-full border border-line px-3 py-1.5 text-xs hover:bg-white/5">Profile</Link>
            </div></td>
          </tr>))}</tbody>
      </table></div>}
      <Modal open={!!current} onClose={() => setSel(null)} title={current ? `${current.firstName} ${current.lastName}` : ""}>
        {current && <div className="space-y-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2"><span className="font-mono text-sage">{current.applicationRef}</span><Badge>{current.status}</Badge></div>
          <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-line p-4">
            {[["Email", current.email], ["Phone", current.phone], ["Date of birth", current.dob], ["City", current.city || "—"], ["Username", current.username], ["Additional info", current.additionalInfo || "—"]].map(([k, v]) => <div key={k}><dt className="text-xs uppercase tracking-wider text-muted2">{k}</dt><dd className="mt-0.5 text-cream">{v}</dd></div>)}
          </dl>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { approveMember(current.id); flash("Approved — membership number issued, customer notified in portal."); setSel(null); }} className="rounded-full bg-sage px-5 py-2.5 text-sm font-bold text-forest hover:bg-sagelight">Approve application</button>
            <button onClick={() => { setMemberStatus(current.id, "Under Review"); flash("Marked Under Review."); setSel(null); }} className={btnDark}>Mark Under Review</button>
          </div>
          <div><label htmlFor="app-reason" className="block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5">Rejection explanation (optional, shown to applicant)</label>
            <input id="app-reason" className="w-full rounded-xl border border-line bg-charcoal/70 px-4 py-2.5 text-cream focus:border-sage focus:outline-none" value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason shown to the applicant…" />
            <button onClick={() => { setMemberStatus(current.id, "Rejected", reason || undefined); flash("Application rejected with note."); setSel(null); setReason(""); }} className="mt-2 rounded-full border border-red-800 px-5 py-2.5 font-semibold text-red-200 hover:bg-red-950/50">Reject application</button></div>
          <form onSubmit={e => { e.preventDefault(); if (!note.trim()) return; updateMember(current.id, { internalNotes: [...current.internalNotes, { date: new Date().toISOString(), text: note.trim(), author: "Admin (demo)" }] }); setNote(""); flash("Internal note saved on the member profile."); }}>
            <label htmlFor="app-note" className="block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5">Internal note</label>
            <div className="flex gap-2"><input id="app-note" className="w-full rounded-xl border border-line bg-charcoal/70 px-4 py-2.5 text-cream focus:border-sage focus:outline-none" value={note} onChange={e => setNote(e.target.value)} placeholder="Internal only…" /><button type="submit" className={btnDark + " shrink-0"}>Save note</button></div>
          </form>
        </div>}
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
