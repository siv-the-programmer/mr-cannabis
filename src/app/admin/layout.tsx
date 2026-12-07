"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { LayoutDashboard, Users, ClipboardCheck, MessageSquareText, MessagesSquare, Package, BarChart3, UserCog, Settings as SettingsIcon, LogOut, ArrowLeft } from "lucide-react";

const NAV = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/members", "Members", Users],
  ["/admin/applications", "Applications", ClipboardCheck],
  ["/admin/enquiries", "Enquiries", MessageSquareText],
  ["/admin/communications", "Communications", MessagesSquare],
  ["/admin/plans", "Membership Plans", Package],
  ["/admin/reports", "Reports", BarChart3],
  ["/admin/staff", "Staff", UserCog],
  ["/admin/settings", "Settings", SettingsIcon],
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { db, logout, ready } = useDemo();
  const path = usePathname(); const router = useRouter();
  const isLogin = path === "/admin/login";
  useEffect(() => { if (ready && !isLogin && db.session?.role !== "admin") router.replace("/admin/login"); }, [ready, isLogin, db.session, router]);
  if (isLogin) return <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">{children}</div>;
  if (!ready || db.session?.role !== "admin") return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted2">Checking admin access…</div>;
  const pending = db.members.filter(m => m.status === "Pending" || m.status === "Under Review").length;
  const newEnq = db.enquiries.filter(e => e.status === "New").length;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-sage">Mr Cannabis Admin</p><h1 className="font-serif text-2xl text-cream">Business Dashboard (Demo)</h1></div>
        <div className="flex gap-2">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm hover:bg-white/5"><ArrowLeft className="h-4 w-4" />Website</Link>
          <button onClick={() => { logout(); router.push("/"); }} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm hover:bg-white/5"><LogOut className="h-4 w-4" />Logout</button>
        </div>
      </div>
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label="Admin navigation">
        {NAV.map(([href, label, Icon]) => <Link key={href} href={href} className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm ${path === href || (href !== "/admin" && path.startsWith(href)) ? "bg-sage text-forest font-semibold" : "border border-line text-cream"}`}><Icon className="h-4 w-4" />{label}</Link>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block"><nav className="sticky top-28 space-y-1 rounded-2xl border border-line bg-pine/80 p-3" aria-label="Admin navigation">
          {NAV.map(([href, label, Icon]) => (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${path === href || (href !== "/admin" && path.startsWith(href)) ? "bg-emerald2 text-cream" : "text-cream/85 hover:bg-white/5"}`}>
              <Icon className="h-4 w-4 shrink-0" />{label}
              {label === "Applications" && pending > 0 && <span className="ml-auto rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-black">{pending}</span>}
              {label === "Enquiries" && newEnq > 0 && <span className="ml-auto rounded-full bg-sage px-2 py-0.5 text-[11px] font-bold text-forest">{newEnq}</span>}
            </Link>))}
        </nav></aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
