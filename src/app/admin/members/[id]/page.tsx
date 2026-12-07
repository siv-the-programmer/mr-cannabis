"use client";
import { use, useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import MemberCard from "@/components/MemberCard";
import { Badge, cardCls, btnPrimary, btnGhost, btnDark, inputCls, labelCls, Field, Modal, Toast } from "@/components/ui";
import { fmtDate, fmtDateTime, initials, isEmail, isPhone } from "@/lib/utils";
import type { MemberStatus } from "@/lib/types";
import { ArrowLeft, StickyNote } from "lucide-react";

export default function AdminMemberDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { db, updateMember, setMemberStatus, approveMember } = useDemo();
  const m = db.members.find(x => x.id === id);
  const [showCard, setShowCard] = useState(false);
  const [note, setNote] = useState(""); const [reason, setReason] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [err, setErr] = useState("");
  if (!m) return <div className="py-16 text-center"><p className="font-serif text-2xl text-cream">Member not found</p><Link href="/admin/members" className="mt-3 inline-block text-sage underline">Back to members</Link></div>;
  const enquiries = db.enquiries.filter(e => e.memberDbId === m.id);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3400); };
  const saveInfo = (e: React.FormEvent) => { e.preventDefault();
    const fd = new FormData(e.currentTarget as HTMLFormElement);
    const patch = { firstName: String(fd.get("firstName")), lastName: String(fd.get("lastName")), email: String(fd.get("email")), phone: String(fd.get("phone")), city: String(fd.get("city")) };
    if (!patch.firstName.trim() || !patch.lastName.trim()) { setErr("Name fields are required."); return; }
    if (!isEmail(patch.email)) { setErr("Enter a valid email."); return; }
    if (!isPhone(patch.phone)) { setErr("Enter a valid phone number."); return; }
    if (db.members.some(x => x.id !== m.id && x.email.toLowerCase() === patch.email.toLowerCase())) { setErr("Another account uses that email."); return; }
    setErr(""); updateMember(m.id, patch); flash("Member information saved.");
  };
  const addNote = (e: React.FormEvent) => { e.preventDefault(); if (!note.trim()) return;
    updateMember(m.id, { internalNotes: [...m.internalNotes, { date: new Date().toISOString(), text: note.trim(), author: "Admin (demo)" }] }); setNote(""); flash("Internal note added."); };
  const setStatus = (s: MemberStatus) => { setMemberStatus(m.id, s, s === "Rejected" ? reason : undefined); flash(`Status set to ${s}.`); };
  return (
    <div className="space-y-6">
      <Link href="/admin/members" className="inline-flex items-center gap-2 text-sm text-sage hover:underline"><ArrowLeft className="h-4 w-4" />All members</Link>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full text-lg font-bold text-cream" style={{ background: `hsl(${m.avatarHue} 35% 28%)` }}>{initials(m.firstName, m.lastName)}</span>
          <div><h2 className="font-serif text-3xl text-cream">{m.firstName} {m.lastName}</h2><p className="text-sm text-muted2">{m.membershipNumber ?? m.applicationRef} · {m.city || "South Africa"}</p></div>
        </div><Badge>{m.status}</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {m.status !== "Approved" && <button onClick={() => { approveMember(m.id); flash(`Approved — membership ${m.membershipNumber ?? "issued"}. Card created in the customer portal.`); }} className={btnPrimary}>Approve & issue membership</button>}
        <button onClick={() => setStatus("Under Review")} className={btnGhost}>Mark Under Review</button>
        {m.status === "Approved" && <button onClick={() => setStatus("Suspended")} className="rounded-full border border-red-800 px-6 py-3 text-sm font-semibold text-red-200 hover:bg-red-950/50">Suspend member</button>}
        {m.status === "Suspended" && <button onClick={() => setStatus("Approved")} className={btnDark}>Reactivate member</button>}
        {m.membershipNumber && <button onClick={() => setShowCard(true)} className={btnGhost}>View member card</button>}
      </div>
      <div className="rounded-2xl border border-line bg-pine/70 p-4">
        <label className={labelCls} htmlFor="rej-reason">Rejection explanation (shown to the customer if rejected)</label>
        <div className="flex flex-col gap-2 sm:flex-row"><input id="rej-reason" className={inputCls} value={reason} onChange={e => setReason(e.target.value)} placeholder="e.g. Incomplete information — please contact support." />
          <button onClick={() => setStatus("Rejected")} className="shrink-0 rounded-xl border border-red-800 px-5 py-2.5 text-sm font-semibold text-red-200 hover:bg-red-950/50">Reject application</button></div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <form onSubmit={saveInfo} className={cardCls + " p-6"}>
          <h3 className="font-serif text-xl text-cream">Personal information</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="First name"><input name="firstName" className={inputCls} defaultValue={m.firstName} /></Field>
            <Field label="Last name"><input name="lastName" className={inputCls} defaultValue={m.lastName} /></Field>
            <Field label="Email"><input name="email" className={inputCls} type="email" defaultValue={m.email} /></Field>
            <Field label="Phone"><input name="phone" className={inputCls} defaultValue={m.phone} /></Field>
            <Field label="City / area"><input name="city" className={inputCls} defaultValue={m.city} /></Field>
            <Field label="Date of birth"><input className={inputCls + " opacity-60"} value={m.dob} disabled /></Field>
          </div>
          {err && <p className="mt-3 text-sm text-red-300" role="alert">{err}</p>}
          <button type="submit" className={`${btnDark} mt-5`}>Save changes</button>
          <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted2">Member ID</dt><dd className="font-mono text-cream">{m.memberId ?? "—"}</dd></div>
            <div className="flex justify-between"><dt className="text-muted2">Application</dt><dd className="font-mono text-cream">{m.applicationRef}</dd></div>
            <div className="flex justify-between"><dt className="text-muted2">Submitted</dt><dd className="text-cream">{fmtDate(m.applicationDate)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted2">Approved</dt><dd className="text-cream">{fmtDate(m.approvedDate)}</dd></div>
          </dl>
        </form>

        <div className="space-y-6">
          <section className={cardCls + " p-6"}>
            <h3 className="inline-flex items-center gap-2 font-serif text-xl text-cream"><StickyNote className="h-5 w-5 text-sage" />Internal admin notes</h3>
            <ul className="mt-4 space-y-3">{m.internalNotes.length === 0 ? <li className="text-sm text-muted2">No internal notes yet.</li> : m.internalNotes.map((n, i) => <li key={i} className="rounded-xl border border-line px-4 py-3 text-sm"><span className="text-cream">{n.text}</span><span className="block text-xs text-muted2">{n.author} · {fmtDateTime(n.date)}</span></li>)}</ul>
            <form onSubmit={addNote} className="mt-4 flex gap-2"><label className="sr-only" htmlFor="adm-note">Add internal note</label><input id="adm-note" className={inputCls} value={note} onChange={e => setNote(e.target.value)} placeholder="Add an internal note…" /><button type="submit" className={btnDark + " shrink-0"}>Add note</button></form>
          </section>
          <section className={cardCls + " p-6"}>
            <h3 className="font-serif text-xl text-cream">Enquiry history</h3>
            {enquiries.length === 0 ? <p className="mt-3 text-sm text-muted2">No demo enquiries from this member yet.</p> : <ul className="mt-4 space-y-2.5">{enquiries.map(e => <li key={e.id} className="flex justify-between rounded-xl border border-line px-4 py-3 text-sm"><span><span className="font-mono text-sage">{e.ref}</span><span className="block text-muted2">{e.items.map(i => i.name).join(", ")}</span></span><Badge>{e.status}</Badge></li>)}</ul>}
          </section>
          <section className={cardCls + " p-6"}>
            <h3 className="font-serif text-xl text-cream">Activity timeline</h3>
            <ol className="mt-4 space-y-3">{[...m.timeline].reverse().map((t, i) => <li key={i} className="flex gap-3 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sage" /><span><span className="text-cream">{t.text}</span><span className="block text-xs text-muted2">{fmtDateTime(t.date)}</span></span></li>)}</ol>
          </section>
        </div>
      </div>
      <Modal open={showCard} onClose={() => setShowCard(false)} title="Member card preview"><MemberCard member={m} large /></Modal>
      <Toast msg={toast} />
    </div>
  );
}
