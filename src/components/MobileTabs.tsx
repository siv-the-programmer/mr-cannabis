"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, UserPlus, IdCard, ScanLine, LayoutDashboard } from "lucide-react";
import { useDemo } from "@/lib/store";

/**
 * Mobile-first bottom tab bar for the public site.
 * Hidden on /portal and /admin (those areas have their own navigation).
 * Thumb-reachable shortcuts to the three things members do most:
 * browse the menu, join, and open their card.
 */
export default function MobileTabs() {
  const pathname = usePathname() || "";
  const { db, currentMember } = useDemo();
  if (pathname.startsWith("/portal") || pathname.startsWith("/admin")) return null;
  const isAdmin = db.session?.role === "admin";

  const tabs = [
    { href: "/", label: "Home", Icon: Home, active: pathname === "/" },
    { href: "/menu", label: "Menu", Icon: LayoutGrid, active: pathname.startsWith("/menu") },
    isAdmin
      ? { href: "/admin", label: "Admin", Icon: ScanLine, active: pathname.startsWith("/admin") }
      : currentMember
        ? { href: "/portal/card", label: "My Card", Icon: IdCard, active: pathname.startsWith("/portal") }
        : { href: "/membership/register", label: "Join", Icon: UserPlus, active: pathname.startsWith("/membership/register") },
    currentMember
      ? { href: "/portal", label: "Portal", Icon: LayoutDashboard, active: pathname.startsWith("/portal") && pathname !== "/portal/card" }
      : { href: "/membership/login", label: "Log in", Icon: LayoutDashboard, active: pathname.startsWith("/membership/login") },
  ];
  // de-dupe the card/portal pair for logged-in members: Card + Portal are both shown intentionally (different jobs)
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/96 backdrop-blur lg:hidden pb-safe" aria-label="Mobile">
      <div className="grid grid-cols-4">
        {tabs.map(({ href, label, Icon, active }) => (
          <Link key={label} href={href} aria-current={active ? "page" : undefined} className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 text-[11px] font-medium ${active ? "text-ink" : "text-muted"}`}>
            {active && <span className="absolute top-0 h-[2px] w-8 rounded-full bg-brass" aria-hidden />}
            <Icon className="h-[22px] w-[22px]" />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
