"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, User } from "lucide-react";
import Logo from "./Logo";
import { useDemo } from "@/lib/store";

const LINKS = [["Home", "/"], ["About", "/about"], ["Membership", "/membership"], ["Menu", "/menu"], ["FAQ", "/faq"], ["Contact", "/contact"]] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { db, currentMember, logout } = useDemo();
  const loggedIn = !!currentMember;
  const isAdmin = db.session?.role === "admin";
  const active = (href: string) => pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur">
      {db.settings.announcementEnabled && db.settings.announcement && (
        <p className="bg-ink px-4 py-2 text-center text-[12px] leading-snug text-white/85">{db.settings.announcement}</p>
      )}
      <nav className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6" aria-label="Main navigation">
        <Logo />
        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([t, h]) => (
            <Link key={h} href={h} className={`rounded-lg px-3 py-2 text-sm transition ${active(h) ? "font-semibold text-ink" : "font-medium text-ink/60 hover:text-ink"}`}>{t}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          {isAdmin ? <Link href="/admin" className="rounded-lg px-3 py-2 text-sm font-medium text-ink/70 hover:text-ink">Admin dashboard</Link>
            : loggedIn ? <><Link href="/portal" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink/70 hover:text-ink"><User className="h-4 w-4" />My portal</Link><button onClick={logout} className="rounded-lg px-3 py-2 text-sm text-muted hover:text-ink">Log out</button></>
            : <Link href="/membership/login" className="rounded-lg px-3 py-2 text-sm font-medium text-ink/70 hover:text-ink">Log in</Link>}
          <Link href="/membership/register" className="inline-flex min-h-[42px] items-center rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/85">Join the club</Link>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <Link href={isAdmin ? "/admin" : loggedIn ? "/portal" : "/membership/login"} className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-ink" aria-label={isAdmin ? "Admin dashboard" : loggedIn ? "My portal" : "Log in"}>
            <User className="h-5 w-5" />
          </Link>
          <button className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-ink" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-line bg-white px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden">
          {LINKS.map(([t, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex min-h-[48px] items-center border-b border-line/70 text-[16px] ${active(h) ? "font-semibold text-ink" : "text-ink/80"}`}>{t}</Link>
          ))}
          <div className="space-y-2.5 pt-4">
            {isAdmin
              ? <Link href="/admin" onClick={() => setOpen(false)} className="flex min-h-[50px] items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-semibold text-white">Admin dashboard</Link>
              : loggedIn
                ? <><Link href="/portal" onClick={() => setOpen(false)} className="flex min-h-[50px] items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-semibold text-white">My portal ({currentMember!.firstName})</Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="flex min-h-[48px] w-full items-center justify-center rounded-lg border border-line px-5 text-[15px] font-medium text-ink">Log out</button></>
                : <><Link href="/membership/login" onClick={() => setOpen(false)} className="flex min-h-[50px] items-center justify-center rounded-lg border border-line px-5 text-[15px] font-semibold text-ink">Log in</Link>
                  <Link href="/membership/register" onClick={() => setOpen(false)} className="flex min-h-[50px] items-center justify-center rounded-lg bg-ink px-5 text-[15px] font-semibold text-white">Join the club — apply now</Link></>}
          </div>
        </div>
      )}
    </header>
  );
}
