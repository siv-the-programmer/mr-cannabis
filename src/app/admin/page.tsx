"use client";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Stat, Badge, cardCls } from "@/components/ui";
import { fmtDate } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function AdminOverview() {
  const { db } = useDemo();
  const total = db.members.length;
  const approved = db.members.filter(m => m.status === "Approved").length;
  const pending = db.members.filter(m => m.status === "Pending" || m.status === "Under Review").length;
  const suspended = db.members.filter(m => m.status === "Suspended").length;
  const newEnq = db.enquiries.filter(e => e.status === "New").length;
  const awaiting = db.enquiries.filter(e => e.status === "New" || e.status === "Reviewing").length;
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setMonth(d.getMonth() - (5 - i)); const label = d.toLocaleString("en-ZA", { month: "short" }); const count = db.members.filter(m => { const x = new Date(m.applicationDate); return x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear(); }).length; return { label, count }; });
  const max = Math.max(1, ...months.map(m => m.count));
  const statusCounts = (["Approved", "Pending", "Under Review", "Rejected", "Suspended"] as const).map(s => ({ s, n: db.members.filter(m => m.status === s).length }));
  const smax = Math.max(1, ...statusCounts.map(x => x.n));
  return (
    <div className="space-y-6">
      <div><h2 className="font-display text-3xl text-ink">Overview</h2><p className="mt-1 text-sm text-muted">Live totals — approve an application or prepare an enquiry and these numbers update everywhere.</p></div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
        <Stat label="Registered accounts" value={total} />
        <Stat label="Approved members" value={approved} sub={`${total ? Math.round(approved / total * 100) : 0}% of accounts`} />
        <Stat label="Pending applications" value={pending} sub="Awaiting review" />
        <Stat label="Suspended members" value={suspended} />
        <Stat label="New enquiries" value={newEnq} sub="Recorded in the portal" />
        <Stat label="Awaiting response" value={awaiting} sub="New + Reviewing" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className={cardCls + " p-6"}>
          <h3 className="font-display text-xl text-ink">Registrations — last 6 months</h3>
          <div className="mt-6 flex h-44 items-end gap-3" role="img" aria-label={`Registration trend: ${months.map(m => `${m.label} ${m.count}`).join(", ")}`}>
            {months.map(m => <div key={m.label} className="flex flex-1 flex-col items-center gap-2"><span className="text-xs text-brass">{m.count}</span><div className="w-full rounded-t-lg bg-ink hover:bg-ink/85 transition-all" style={{ height: `${Math.max(6, m.count / max * 130)}px` }} title={`${m.label}: ${m.count} registrations`} /><span className="text-[11px] text-muted">{m.label}</span></div>)}
          </div>
        </section>
        <section className={cardCls + " p-6"}>
          <h3 className="font-display text-xl text-ink">Membership status breakdown</h3>
          <div className="mt-6 space-y-3">{statusCounts.map(x => (
            <div key={x.s} className="flex items-center gap-3 text-sm"><span className="w-28"><Badge>{x.s}</Badge></span><span className="h-3 flex-1 rounded-full bg-black/[0.06]"><span className="block h-3 rounded-full bg-ink" style={{ width: `${x.n / smax * 100}%` }} /></span><span className="w-8 text-right text-ink">{x.n}</span></div>))}
          </div>
        </section>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className={cardCls + " p-6"}>
          <div className="flex justify-between items-center"><h3 className="font-display text-xl text-ink">Recent registrations</h3><Link href="/admin/members" className="text-sm text-brass hover:underline inline-flex items-center gap-1">All members <ArrowRight className="h-3.5 w-3.5" /></Link></div>
          <ul className="mt-4 space-y-2.5">{[...db.members].sort((a, b) => +new Date(b.applicationDate) - +new Date(a.applicationDate)).slice(0, 5).map(m => <li key={m.id}><Link href={`/admin/members/${m.id}`} className="flex justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm hover:border-brass/50"><span>{m.firstName} {m.lastName}<span className="block text-xs text-muted">{fmtDate(m.applicationDate)} · {m.applicationRef}</span></span><Badge>{m.status}</Badge></Link></li>)}</ul>
        </section>
        <section className={cardCls + " p-6"}>
          <div className="flex justify-between items-center"><h3 className="font-display text-xl text-ink">Recent activity</h3><Link href="/admin/enquiries" className="text-sm text-brass hover:underline inline-flex items-center gap-1">Enquiries <ArrowRight className="h-3.5 w-3.5" /></Link></div>
          <ul className="mt-4 space-y-2.5">{db.enquiries.slice(0, 5).map(e => <li key={e.id} className="flex justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm"><span>{e.customerName}<span className="block text-xs text-muted">{e.ref} · {fmtDate(e.date)}</span></span><Badge>{e.status}</Badge></li>)}</ul>
          <p className="mt-4 text-xs text-muted">Note: enquiries are recorded here when a member prepares them, before the WhatsApp handoff — WhatsApp delivery is confirmed only when the member presses Send.</p>
        </section>
      </div>
    </div>
  );
}
