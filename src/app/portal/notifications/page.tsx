"use client";
import { useDemo } from "@/lib/store";
import { cardCls, Empty } from "@/components/ui";
import { fmtDateTime } from "@/lib/utils";
import { Bell, CheckCheck } from "lucide-react";

export default function PortalNotifications() {
  const { db, currentMember, setDB } = useDemo();
  if (!currentMember) return null;
  const mine = db.notifications.filter(n => n.memberDbId === currentMember.id || n.memberDbId === null);
  const markAll = () => setDB(d => { d.notifications.forEach(n => { if (n.memberDbId === currentMember.id || n.memberDbId === null) n.read = true; }); return d; });
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-3xl text-ink inline-flex items-center gap-2"><Bell className="h-7 w-7 text-brass" />Notifications</h2>
        <button onClick={markAll} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-black/[0.04]"><CheckCheck className="h-4 w-4" />Mark all read</button></div>
      {mine.length === 0 ? <Empty title="No notifications" body="Application updates, enquiry confirmations and announcements will appear here." /> :
      <div className="space-y-3">{mine.map(n => (
        <button key={n.id} onClick={() => setDB(d => { const x = d.notifications.find(y => y.id === n.id); if (x) x.read = true; return d; })} className={`${cardCls} block w-full p-5 text-left ${!n.read ? "border-brass/60" : ""}`}>
          <span className="flex flex-wrap justify-between gap-2"><span className="font-semibold text-ink">{n.title}</span><span className="text-xs text-muted">{fmtDateTime(n.date)}</span></span>
          <span className="mt-1 block text-sm text-muted leading-relaxed">{n.body}</span>
          <span className="mt-2 inline-block rounded-full bg-black/[0.03] px-2.5 py-1 text-[11px] text-brass">{n.type}{!n.read ? " · New" : ""}</span>
        </button>))}</div>}
    </div>
  );
}
