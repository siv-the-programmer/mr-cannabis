"use client";
import { useDemo } from "@/lib/store";
import { cardCls, Stat } from "@/components/ui";
import { fmtR } from "@/lib/utils";

export default function AdminReports() {
  const { db } = useDemo();
  const decided = db.members.filter(m => m.status === "Approved" || m.status === "Rejected");
  const approved = db.members.filter(m => m.status === "Approved").length;
  const rate = decided.length ? Math.round(approved / decided.length * 100) : 0;
  const statuses = ["Approved", "Pending", "Under Review", "Rejected", "Suspended"].map(s => ({ s, n: db.members.filter(m => m.status === s).length }));
  const enqStatuses = ["New", "Reviewing", "Responded", "Closed"].map(s => ({ s, n: db.enquiries.filter(e => e.status === s).length }));
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() - (6 - i) * 864e5); const key = d.toDateString(); return { label: d.toLocaleDateString("en-ZA", { weekday: "short" }), reg: db.members.filter(m => new Date(m.applicationDate).toDateString() === key).length + (i === 6 ? db.members.filter(m => new Date(m.applicationDate).toDateString() === key).length : 0), enq: db.enquiries.filter(e => new Date(e.date).toDateString() === key).length }; });
  const maxDay = Math.max(1, ...days.map(d => Math.max(d.reg, d.enq)));
  const topItems = Object.values(db.enquiries.flatMap(e => e.items).reduce((acc: Record<string, number>, i) => { acc[i.name] = (acc[i.name] || 0) + i.qty; return acc; }, {})).length ? (Object.entries(db.enquiries.flatMap(e => e.items).reduce((acc: Record<string, number>, i) => { acc[i.name] = (acc[i.name] || 0) + i.qty; return acc; }, {})).sort((a, b) => b[1] - a[1])) : [];
  const bar = (n: number, max: number) => <span className="h-3.5 flex-1 rounded-full bg-white/10"><span className="block h-3.5 rounded-full bg-sage" style={{ width: `${max ? n / max * 100 : 0}%` }} /></span>;
  return (
    <div className="space-y-6">
      <div><h2 className="font-serif text-3xl text-cream">Reports & Statistics</h2><p className="mt-1 text-sm text-muted2">Computed live from demo data. Advertised enquiry value is indicative only — no transactions occur in this frontend.</p></div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Approval rate (decided)" value={`${rate}%`} sub={`${approved} approved of ${decided.length} decided`} />
        <Stat label="Total accounts" value={db.members.length} />
        <Stat label="Demo enquiries" value={db.enquiries.length} />
        <Stat label="Advertised enquiry value" value={fmtR(db.enquiries.reduce((s, e) => s + e.items.reduce((a, i) => a + i.price * i.qty, 0), 0))} sub="Indicative demo total" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className={cardCls + " p-6"}><h3 className="font-serif text-xl text-cream">Last 7 days — registrations & enquiries</h3>
          <div className="mt-6 space-y-4">{days.map(d => <div key={d.label} className="grid grid-cols-[52px_1fr_auto] items-center gap-3 text-sm"><span className="text-muted2">{d.label}</span><span className="space-y-1"><span className="flex items-center gap-2 text-xs"><span className="w-16">Reg: {d.reg}</span>{bar(d.reg, maxDay)}</span><span className="flex items-center gap-2 text-xs"><span className="w-16">Enq: {d.enq}</span>{bar(d.enq, maxDay)}</span></span><span /></div>)}</div>
          <p className="mt-4 text-xs text-muted2">Seed demo data is spread across recent months; new registrations and enquiries land on today.</p></section>
        <section className={cardCls + " p-6"}><h3 className="font-serif text-xl text-cream">Membership status breakdown</h3>
          <div className="mt-6 space-y-3.5">{statuses.map(x => <div key={x.s} className="flex items-center gap-3 text-sm"><span className="w-28 text-cream/90">{x.s}</span>{bar(x.n, Math.max(1, ...statuses.map(y => y.n)))}<span className="w-8 text-right text-cream">{x.n}</span></div>)}</div></section>
        <section className={cardCls + " p-6"}><h3 className="font-serif text-xl text-cream">Enquiry status breakdown</h3>
          <div className="mt-6 space-y-3.5">{enqStatuses.map(x => <div key={x.s} className="flex items-center gap-3 text-sm"><span className="w-28 text-cream/90">{x.s}</span>{bar(x.n, Math.max(1, ...enqStatuses.map(y => y.n)))}<span className="w-8 text-right text-cream">{x.n}</span></div>)}</div></section>
        <section className={cardCls + " p-6"}><h3 className="font-serif text-xl text-cream">Most referenced catalogue listings</h3>
          {topItems.length === 0 ? <p className="mt-4 text-sm text-muted2">No enquiries yet.</p> : <ol className="mt-5 space-y-3">{topItems.slice(0, 6).map(([name, n], i) => <li key={name} className="flex items-center gap-3 text-sm"><span className="font-serif text-lg text-sage w-6">{i + 1}</span><span className="flex-1 text-cream">{name}</span>{bar(n as number, topItems[0][1] as number)}<span className="text-muted2">×{n}</span></li>)}</ol>}
          <div className="mt-6 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b border-line text-xs uppercase text-muted2"><th className="py-2 pr-3">Metric</th><th className="py-2">Value</th></tr></thead><tbody>
            {[["Approved members", approved], ["Pending + Under Review", statuses[1].n + statuses[2].n], ["Open enquiries (New/Reviewing)", enqStatuses[0].n + enqStatuses[1].n], ["Closed enquiries", enqStatuses[3].n]].map(([k, v]) => <tr key={k as string} className="border-b border-line/50"><td className="py-2.5 pr-3 text-muted2">{k}</td><td className="py-2.5 font-semibold text-cream">{v}</td></tr>)}
          </tbody></table></div>
        </section>
      </div>
    </div>
  );
}
