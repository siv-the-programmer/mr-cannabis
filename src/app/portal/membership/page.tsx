"use client";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, cardCls } from "@/components/ui";
import { fmtDate } from "@/lib/utils";
import { CreditCard, Clock } from "lucide-react";

export default function PortalMembership() {
  const { db, currentMember } = useDemo();
  if (!currentMember) return null;
  const m = currentMember; const plan = db.plans.find(p => p.id === m.planId);
  const rows: [string, string][] = [
    ["Membership number", m.membershipNumber ?? "Issued on approval"], ["Member ID", m.memberId ?? "Issued on approval"],
    ["Application reference", m.applicationRef], ["Status", m.status],
    ["Application submitted", fmtDate(m.applicationDate)], ["Approved on", fmtDate(m.approvedDate)],
    ["Member since", fmtDate(m.joinDate)], ["Membership Plan", plan?.name || "Membership Plan"],
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-3xl text-ink">My Membership</h2><Badge>{m.status}</Badge></div>
      <div className={cardCls + " overflow-hidden"}>
        <dl className="divide-y divide-line">{rows.map(([k, v]) => <div key={k} className="flex flex-col gap-1 px-5 py-3.5 text-sm sm:flex-row sm:justify-between"><dt className="text-muted">{k}</dt><dd className="font-medium text-ink">{v}</dd></div>)}</dl>
      </div>
      {m.status === "Rejected" && m.rejectionReason && <div className="rounded-2xl border border-red-300 bg-red-50 p-5 text-sm text-red-800"><strong>Admin note:</strong> {m.rejectionReason}</div>}
      {plan && <div className={cardCls + " p-6"}><h3 className="font-display text-xl text-ink">{plan.name}</h3><p className="mt-2 text-sm text-muted leading-relaxed">{plan.description}</p>
        <ul className="mt-4 grid gap-2 text-sm text-ink/90 sm:grid-cols-2">{plan.benefits.map(b => <li key={b}>✓ {b}</li>)}</ul></div>}
      <div className={cardCls + " p-6"}>
        <h3 className="inline-flex items-center gap-2 font-display text-xl text-ink"><Clock className="h-5 w-5 text-brass" />Account timeline</h3>
        <ol className="mt-4 space-y-3">{[...m.timeline].reverse().map((t, i) => <li key={i} className="flex gap-3 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" /><span><span className="text-ink">{t.text}</span><span className="block text-xs text-muted">{fmtDate(t.date)}</span></span></li>)}</ol>
      </div>
      <Link href="/portal/card" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink/85"><CreditCard className="h-4 w-4" />Open my member card</Link>
      <p className="text-xs text-muted">Your membership number and Member ID stay the same for the life of your account and cannot be edited.</p>
    </div>
  );
}
