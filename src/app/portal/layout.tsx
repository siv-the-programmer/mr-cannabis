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

const TABS = [
  ["/portal", "Home", LayoutDashboard],
  ["/portal/card", "Card", CreditCard],
  ["/menu", "Menu", ShoppingBag],
  ["/portal/history", "History", History],
  ["/portal/support", "Help", LifeBuoy],
] as const;

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { db, currentMember, logout, ready } = useDemo();
  const path = usePathname(); const router = useRouter();
  useEffect(() => { if (ready && !currentMember) router.replace("/membership/login?next=/portal"); }, [ready, currentMember, router]);
  if (!ready || !currentMember) return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted">Loading your portal…</div>;
  const unread = db.notifications.filter(n => (n.memberDbId === currentMember.id || n.memberDbId === null) && !n.read).length;
  const linkCls = (href: string) => `flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${path === href ? "bg-ink font-semibold text-white" : "font-medium text-ink/70 hover:bg-black/[0.04] hover:text-ink"}`;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brass">Members portal</p>
          <h1 className="mt-1.5 font-display text-[26px] leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">Welcome, {currentMember.firstName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/portal/notifications" className="relative grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-ink hover:bg-black/[0.04]" aria-label={`Notifications, ${unread} unread`}>
            <Bell className="h-5 w-5" />{unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">{unread}</span>}
          </Link>
          <button onClick={() => { logout(); router.push("/"); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-black/[0.04]"><LogOut className="h-4 w-4" />Log out</button>
        </div>
      </div>

      {currentMember.status !== "Approved" && (
        <div className="mb-5 rounded-xl border border-[#EAD9A8] bg-[#FBF3DE] px-4 py-3.5 text-sm leading-relaxed text-[#6B5110]" role="status">
          <strong>Application status: {currentMember.status}.</strong>{" "}
          {currentMember.status === "Rejected" ? `${currentMember.rejectionReason || "Please contact support if you would like to query this decision."}` : "Your membership number and card are issued once your application is approved. You can still update your profile and view your account."}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[248px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 space-y-0.5 rounded-xl border border-line bg-white p-2 shadow-soft" aria-label="Portal navigation">
            {NAV.map(([href, label, Icon]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={linkCls(href)}><Icon className="h-[18px] w-[18px] shrink-0" />{label}{label === "Notifications" && unread > 0 && <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-ink ring-1 ring-line">{unread}</span>}</Link>)}
          </nav>
        </aside>
        <div className="min-w-0 pb-24 lg:pb-0">{children}</div>
      </div>

      {/* Mobile portal tab bar */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/96 backdrop-blur lg:hidden pb-safe" aria-label="Portal mobile navigation">
        <div className="grid grid-cols-5">
          {TABS.map(([href, label, Icon]) => {
            const active = href === "/menu" ? path === "/menu" : path === href;
            return (
              <Link key={label} href={href} aria-current={active ? "page" : undefined} className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 text-[10.5px] font-medium ${active ? "text-ink" : "text-muted"}`}>
                {active && <span className="absolute top-0 h-[2px] w-8 rounded-full bg-brass" aria-hidden />}
                <span className="relative"><Icon className="h-[21px] w-[21px]" />{label === "Home" && unread > 0 && <span className="absolute -right-2 -top-1 h-2 w-2 rounded-full bg-ink" aria-hidden />}</span>
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
