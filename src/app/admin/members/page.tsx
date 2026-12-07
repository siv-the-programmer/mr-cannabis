"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, btnDark, Empty } from "@/components/ui";
import { fmtDate } from "@/lib/utils";
import { Search, Eye, Ban, CheckCircle2 } from "lucide-react";
import type { MemberStatus } from "@/lib/types";

const STATUSES: ("All" | MemberStatus)[] = ["All", "Approved", "Pending", "Under Review", "Rejected", "Suspended"];
export default function AdminMembers() {
  const { db, setMemberStatus, approveMember } = useDemo();
  const [q, setQ] = useState(""); const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");
  const [sort, setSort] = useState("date-desc"); const [page, setPage] = useState(1); const PER = 8;
  const list = useMemo(() => {
    let l = db.members.filter(m => (status === "All" || m.status === status) && `${m.firstName} ${m.lastName} ${m.email} ${m.membershipNumber || ""} ${m.memberId || ""}`.toLowerCase().includes(q.toLowerCase()));
    if (sort === "name") l = [...l].sort((a, b) => a.lastName.localeCompare(b.lastName));
    if (sort === "date-asc") l = [...l].sort((a, b) => +new Date(a.applicationDate) - +new Date(b.applicationDate));
    if (sort === "date-desc") l = [...l].sort((a, b) => +new Date(b.applicationDate) - +new Date(a.applicationDate));
    return l;
  }, [db.members, q, status, sort]);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const shown = list.slice((page - 1) * PER, page * PER);
  return (
    <div className="space-y-5">
      <div><h2 className="font-serif text-3xl text-cream">Members</h2><p className="mt-1 text-sm text-muted2">{list.length} account(s) · Search, filter, sort and open a profile to manage the demo record.</p></div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1"><Search className="absolute left-4 top-3.5 h-4 w-4 text-muted2" /><span className="sr-only">Search members</span><input value={q} onChange={e => { setQ(e.target.value); setPage(1); }} placeholder="Search name, email, membership number…" className="w-full rounded-full border border-line bg-charcoal/70 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none" /></label>
        <select value={status} onChange={e => { setStatus(e.target.value as never); setPage(1); }} aria-label="Filter by status" className="rounded-full border border-line bg-charcoal px-4 py-3 text-sm text-cream">{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort members" className="rounded-full border border-line bg-charcoal px-4 py-3 text-sm text-cream"><option value="date-desc">Newest first</option><option value="date-asc">Oldest first</option><option value="name">Name A–Z</option></select>
      </div>
      {shown.length === 0 ? <Empty title="No members match" body="Try a different search or status filter." /> : <>
      <div className={cardCls + " overflow-x-auto"}>
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead><tr className="border-b border-line text-xs uppercase tracking-wider text-muted2">{["Member", "Membership No.", "Contact", "Registered", "Status", "Actions"].map(h => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{shown.map(m => (
            <tr key={m.id} className="border-b border-line/60 hover:bg-white/[0.03]">
              <td className="px-4 py-3.5"><Link href={`/admin/members/${m.id}`} className="font-medium text-cream hover:text-sage">{m.firstName} {m.lastName}</Link><span className="block text-xs text-muted2">{m.memberId ?? m.applicationRef}</span></td>
              <td className="px-4 py-3.5 font-mono text-sage">{m.membershipNumber ?? "—"}</td>
              <td className="px-4 py-3.5 text-muted2">{m.email}<span className="block">{m.phone}</span></td>
              <td className="px-4 py-3.5 text-muted2">{fmtDate(m.applicationDate)}</td>
              <td className="px-4 py-3.5"><Badge>{m.status}</Badge></td>
              <td className="px-4 py-3.5"><div className="flex flex-wrap gap-1.5">
                <Link href={`/admin/members/${m.id}`} className={btnDark + " px-3 py-1.5 text-xs"}><Eye className="h-3.5 w-3.5" />Profile</Link>
                {m.status !== "Approved" && m.status !== "Suspended" && <button onClick={() => approveMember(m.id)} className="inline-flex items-center gap-1 rounded-full bg-sage px-3 py-1.5 text-xs font-semibold text-forest hover:bg-sagelight"><CheckCircle2 className="h-3.5 w-3.5" />Approve</button>}
                {m.status === "Approved" && <button onClick={() => setMemberStatus(m.id, "Suspended")} className="inline-flex items-center gap-1 rounded-full border border-red-800 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-950/50"><Ban className="h-3.5 w-3.5" />Suspend</button>}
                {m.status === "Suspended" && <button onClick={() => setMemberStatus(m.id, "Approved")} className="rounded-full border border-sage/50 px-3 py-1.5 text-xs font-semibold text-sage hover:bg-white/5">Reactivate</button>}
              </div></td>
            </tr>))}</tbody>
        </table>
      </div>
      <div className="flex items-center justify-between text-sm text-muted2">
        <span>Page {page} of {pages} · {list.length} results</span>
        <span className="flex gap-2"><button disabled={page <= 1} onClick={() => setPage(page - 1)} className="rounded-full border border-line px-4 py-2 disabled:opacity-40 hover:bg-white/5">Previous</button><button disabled={page >= pages} onClick={() => setPage(page + 1)} className="rounded-full border border-line px-4 py-2 disabled:opacity-40 hover:bg-white/5">Next</button></span>
      </div></>}
    </div>
  );
}
