"use client";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import MemberCard from "@/components/MemberCard";
import { Badge, cardCls, btnPrimary } from "@/components/ui";
import { fmtDate, initials } from "@/lib/utils";
import { ArrowRight, Bell, LifeBuoy, ShoppingBag } from "lucide-react";

export default function PortalHome() {
  const { db, currentMember } = useDemo();
  if (!currentMember) return null;
  const m = currentMember;
  const myEnquiries = db.enquiries.filter(e => e.memberDbId === m.id);
  const myNotifs = db.notifications.filter(n => n.memberDbId === m.id || n.memberDbId === null);
  const fields = [m.firstName, m.lastName, m.email, m.phone, m.city];
  const completion = Math.round(fields.filter(Boolean).length / fields.length * 100);
  const plan = db.plans.find(p => p.id === m.planId);
  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <MemberCard member={m} />
        <div className={cardCls + " p-6"}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full text-lg font-bold text-cream" style={{ background: `hsl(${m.avatarHue} 35% 28%)` }}>{initials(m.firstName, m.lastName)}</span>
              <div><h2 className="font-serif text-2xl text-cream">{m.firstName} {m.lastName}</h2><p className="text-sm text-muted2">{m.memberId ? `Member ID ${m.memberId}` : "Member ID issued on approval"} · {m.city || "South Africa"}</p></div>
            </div><Badge>{m.status}</Badge>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-xs uppercase tracking-wider text-muted2">Membership No.</dt><dd className="mt-1 font-mono text-cream">{m.membershipNumber ?? "Pending"}</dd></div>
            <div><dt className="text-xs uppercase tracking-wider text-muted2">Plan</dt><dd className="mt-1 text-cream">{plan?.name || "Club Member"}</dd></div>
            <div><dt className="text-xs uppercase tracking-wider text-muted2">Application</dt><dd className="mt-1 text-cream">{m.applicationRef}</dd></div>
            <div><dt className="text-xs uppercase tracking-wider text-muted2">Member since</dt><dd className="mt-1 text-cream">{fmtDate(m.joinDate || m.approvedDate) || "Pending approval"}</dd></div>
          </dl>
          <div className="mt-6">
            <div className="flex justify-between text-xs text-muted2"><span>Profile completion</span><span>{completion}%</span></div>
            <div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-sage transition-all" style={{ width: `${completion}%` }} /></div>
            {completion < 100 && <Link href="/portal/profile" className="mt-2 inline-block text-xs text-sage underline">Complete your profile →</Link>}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/menu" className={btnPrimary}><ShoppingBag className="h-4 w-4" />Browse catalogue</Link>
            <Link href="/portal/card" className="inline-flex items-center gap-2 rounded-full border border-sage/40 px-5 py-3 text-sm font-semibold text-cream hover:bg-white/5">View card <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={cardCls + " p-6"}>
          <div className="flex justify-between items-center"><h2 className="font-serif text-xl text-cream">Recent enquiries</h2><Link className="text-sm text-sage hover:underline" href="/portal/history">View all</Link></div>
          {myEnquiries.length === 0 ? <p className="mt-4 text-sm text-muted2">No enquiries yet. <Link href="/menu" className="text-sage underline">Browse the catalogue</Link> and prepare your first enquiry — your details are added automatically.</p>
            : <ul className="mt-4 space-y-3">{myEnquiries.slice(0, 3).map(e => <li key={e.id} className="flex justify-between gap-3 rounded-xl border border-line px-4 py-3 text-sm"><span><span className="font-mono text-sage">{e.ref}</span><span className="block text-muted2">{e.items.map(i => i.name).join(", ")}</span></span><Badge>{e.status}</Badge></li>)}</ul>}
        </section>
        <section className={cardCls + " p-6"}>
          <div className="flex justify-between items-center"><h2 className="font-serif text-xl text-cream inline-flex items-center gap-2"><Bell className="h-5 w-5 text-sage" />Notifications</h2><Link className="text-sm text-sage hover:underline" href="/portal/notifications">View all</Link></div>
          {myNotifs.length === 0 ? <p className="mt-4 text-sm text-muted2">No notifications yet.</p>
            : <ul className="mt-4 space-y-3">{myNotifs.slice(0, 3).map(n => <li key={n.id} className="rounded-xl border border-line px-4 py-3 text-sm"><span className="font-medium text-cream">{n.title}</span><span className="block text-muted2">{n.body}</span></li>)}</ul>}
        </section>
      </div>
      <Link href="/portal/support" className={`${cardCls} flex items-center justify-between gap-4 p-5 hover:border-sage/50 transition`}>
        <span className="inline-flex items-center gap-3"><LifeBuoy className="h-6 w-6 text-sage" /><span><span className="block font-semibold text-cream">Need help?</span><span className="text-sm text-muted2">Support, FAQs and WhatsApp — all in one place.</span></span></span><ArrowRight className="h-5 w-5 text-sage" />
      </Link>
    </div>
  );
}
