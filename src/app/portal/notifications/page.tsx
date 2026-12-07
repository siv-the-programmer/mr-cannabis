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
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-serif text-3xl text-cream inline-flex items-center gap-2"><Bell className="h-7 w-7 text-sage" />Notifications</h2>
        <button onClick={markAll} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:bg-white/5"><CheckCheck className="h-4 w-4" />Mark all read</button></div>
      {mine.length === 0 ? <Empty title="No notifications" body="Application updates, enquiry confirmations and announcements will appear here." /> :
      <div className="space-y-3">{mine.map(n => (
        <button key={n.id} onClick={() => setDB(d => { const x = d.notifications.find(y => y.id === n.id); if (x) x.read = true; return d; })} className={`${cardCls} block w-full p-5 text-left ${!n.read ? "border-sage/60" : ""}`}>
          <span className="flex flex-wrap justify-between gap-2"><span className="font-semibold text-cream">{n.title}</span><span className="text-xs text-muted2">{fmtDateTime(n.date)}</span></span>
          <span className="mt-1 block text-sm text-muted2 leading-relaxed">{n.body}</span>
          <span className="mt-2 inline-block rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-sage">{n.type}{!n.read ? " · New" : ""}</span>
        </button>))}</div>}
    </div>
  );
}
