"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { LayoutDashboard, IdCard, CreditCard, UserRound, History, Bell, LifeBuoy, LogOut, ShoppingBag } from "lucide-react";

const NAV = [
  ["/portal", "Dashboard", LayoutDashboard],
  ["/portal/membership", "My Membership", IdCard],
  ["/portal/card", "Member Card", CreditCard],
  ["/portal/enquiry", "New Enquiry", ShoppingBag],
  ["/portal/history", "Enquiry History", History],
  ["/portal/profile", "Profile", UserRound],
  ["/portal/notifications", "Notifications", Bell],
  ["/portal/support", "Support", LifeBuoy],
] as const;

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { db, currentMember, logout, ready } = useDemo();
  const path = usePathname(); const router = useRouter();
  useEffect(() => { if (ready && !currentMember) router.replace("/membership/login?next=/portal"); }, [ready, currentMember, router]);
  if (!ready || !currentMember) return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted2">Loading your portal…</div>;
  const unread = db.notifications.filter(n => (n.memberDbId === currentMember.id || n.memberDbId === null) && !n.read).length;
  const linkCls = (href: string) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${path === href ? "bg-emerald2 text-cream" : "text-cream/85 hover:bg-white/5"}`;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-sage">Mr Cannabis Membership Portal</p>
          <h1 className="font-serif text-2xl text-cream">Welcome, {currentMember.firstName}</h1></div>
        <div className="flex items-center gap-3">
          <Link href="/portal/notifications" className="relative rounded-full border border-line p-2.5 hover:bg-white/5" aria-label={`Notifications, ${unread} unread`}>
            <Bell className="h-5 w-5" />{unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-sage text-[10px] font-bold text-forest">{unread}</span>}
          </Link>
          <button onClick={() => { logout(); router.push("/"); }} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm hover:bg-white/5"><LogOut className="h-4 w-4" />Logout</button>
        </div>
      </div>
      {currentMember.status !== "Approved" && (
        <div className="mb-6 rounded-2xl border border-amber-700/60 bg-amber-950/40 px-5 py-4 text-sm leading-relaxed text-amber-100">
          <strong>Application status: {currentMember.status}.</strong>{" "}
          {currentMember.status === "Rejected" ? `${currentMember.rejectionReason || "Please contact support if you would like to query this decision."}` : "Your membership number and card are issued once your application is approved. You can still update your profile and view your account."}
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 space-y-1 rounded-2xl border border-line bg-pine/80 p-3" aria-label="Portal navigation">
            {NAV.map(([href, label, Icon]) => <Link key={href} href={href} className={linkCls(href)}><Icon className="h-4 w-4 shrink-0" />{label}{label === "Notifications" && unread > 0 && <span className="ml-auto rounded-full bg-sage px-2 py-0.5 text-[11px] font-bold text-forest">{unread}</span>}</Link>)}
          </nav>
        </aside>
        <div className="min-w-0 pb-24 lg:pb-0">{children}</div>
      </div>
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-forest/97 backdrop-blur lg:hidden" aria-label="Portal mobile navigation">
        <div className="flex justify-around px-1 py-2">
          {NAV.slice(0, 5).map(([href, label, Icon]) => (
            <Link key={href} href={href} className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] ${path === href ? "text-sage" : "text-muted2"}`}><Icon className="h-5 w-5" />{label.split(" ").pop()}</Link>
          ))}
          <Link href="/portal/support" className={`flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] ${path === "/portal/support" ? "text-sage" : "text-muted2"}`}><LifeBuoy className="h-5 w-5" />Help</Link>
        </div>
      </nav>
    </div>
  );
}
