"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDemo } from "@/lib/store";
import { LayoutDashboard, Users, ClipboardCheck, MessageSquareText, ScanLine, MessagesSquare, Package, BarChart3, UserCog, Settings as SettingsIcon, LogOut, ArrowLeft } from "lucide-react";

const NAV = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/members", "Members", Users],
  ["/admin/applications", "Applications", ClipboardCheck],
  ["/admin/enquiries", "Enquiries", MessageSquareText],
  ["/admin/deliveries", "Deliveries", ScanLine],
  ["/admin/communications", "Communications", MessagesSquare],
  ["/admin/plans", "Membership Plan", Package],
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
  if (!ready || db.session?.role !== "admin") return <div className="mx-auto max-w-3xl px-4 py-24 text-center text-muted">Checking admin access…</div>;
  const pending = db.members.filter(m => m.status === "Pending" || m.status === "Under Review").length;
  const newEnq = db.enquiries.filter(e => e.status === "New").length;
  const outNow = db.enquiries.filter(e => e.status === "Out for delivery").length;
  const isActive = (href: string) => path === href || (href !== "/admin" && path.startsWith(href));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brass">Mr Cannabis · Admin</p>
          <h1 className="mt-1.5 font-display text-[26px] leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">Business dashboard</h1>
          <p className="mt-1 text-sm text-muted">Members, applications, enquiries and QR-verified deliveries.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-black/[0.04]"><ArrowLeft className="h-4 w-4" />Website</Link>
          <button onClick={() => { logout(); router.push("/"); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-ink hover:bg-black/[0.04]"><LogOut className="h-4 w-4" />Log out</button>
        </div>
      </div>

      {/* Mobile / tablet nav: scrollable chips in a white panel */}
      <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto bg-white px-4 py-3 shadow-soft sm:-mx-6 sm:px-6 lg:hidden" aria-label="Admin navigation">
        {NAV.map(([href, label, Icon]) => (
          <Link key={href} href={href} className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium ${isActive(href) ? "bg-ink text-white" : "border border-line text-ink"}`}>
            <Icon className="h-4 w-4" />{label}
            {label === "Applications" && pending > 0 && <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-ink">{pending}</span>}
            {label === "Enquiries" && newEnq > 0 && <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-ink">{newEnq}</span>}
            {label === "Deliveries" && outNow > 0 && <span className="rounded-full bg-brass2 px-1.5 py-0.5 text-[10px] font-bold text-ink">{outNow}</span>}
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[248px_1fr]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 rounded-xl border border-line bg-white p-2 shadow-soft" aria-label="Admin navigation">
            {NAV.map(([href, label, Icon]) => (
              <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={`flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isActive(href) ? "bg-ink font-semibold text-white" : "font-medium text-ink/70 hover:bg-black/[0.04] hover:text-ink"}`}>
                <Icon className="h-[18px] w-[18px] shrink-0" />{label}
                {label === "Applications" && pending > 0 && <span className="ml-auto rounded-full bg-[#FAF0D7] px-2 py-0.5 text-[11px] font-bold text-[#7A5A12]">{pending}</span>}
                {label === "Enquiries" && newEnq > 0 && <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-ink ring-1 ring-line">{newEnq}</span>}
                {label === "Deliveries" && outNow > 0 && <span className="ml-auto rounded-full bg-brass2 px-2 py-0.5 text-[11px] font-bold text-ink">{outNow}</span>}
              </Link>
            ))}
            <p className="mt-3 border-t border-line px-3 pt-3 pb-1.5 text-[11.5px] leading-relaxed text-muted">Changes save instantly across the site, portal and admin.</p>
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
