"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, User } from "lucide-react";
import Logo from "./Logo";
import { useDemo } from "@/lib/store";

const LINKS = [["Home","/"],["About","/about"],["Membership","/membership"],["Menu","/menu"],["FAQ","/faq"],["Contact","/contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { db, currentMember, logout } = useDemo();
  const loggedIn = !!currentMember;
  const isAdmin = db.session?.role === "admin";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-forest/95 backdrop-blur">
      {db.settings.announcementEnabled && db.settings.announcement && (
        <p className="bg-emerald2 px-4 py-2 text-center text-xs text-cream">{db.settings.announcement}</p>
      )}
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6" aria-label="Main navigation">
        <Logo />
        <div className="hidden lg:flex items-center gap-6 text-sm">
          {LINKS.map(([t, h]) => <Link key={h} href={h} className="text-cream/85 hover:text-sage transition">{t}</Link>)}
        </div>
        <div className="hidden lg:flex items-center gap-3">
          {isAdmin ? <Link href="/admin" className="text-sm text-sage hover:underline">Admin Dashboard</Link>
            : loggedIn ? <><Link href="/portal" className="inline-flex items-center gap-2 text-sm text-cream hover:text-sage"><User className="h-4 w-4" />My Portal</Link><button onClick={logout} className="text-sm text-muted2 hover:text-cream">Logout</button></>
            : <Link href="/membership/login" className="text-sm font-medium text-cream hover:text-sage">Login</Link>}
          <Link href="/membership/register" className="rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-forest hover:bg-sagelight">Join the Club</Link>
        </div>
        <button className="lg:hidden rounded-lg border border-line p-2 text-cream" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-line px-4 py-4 space-y-1 bg-forest">
          {LINKS.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-cream hover:bg-white/5">{t}</Link>)}
          {isAdmin ? <Link href="/admin" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sage hover:bg-white/5">Admin Dashboard</Link>
            : loggedIn ? <><Link href="/portal" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-sage">My Portal ({currentMember!.firstName})</Link><button onClick={() => { logout(); setOpen(false); }} className="block w-full text-left rounded-lg px-3 py-3 text-cream">Logout</button></>
            : <Link href="/membership/login" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-cream hover:bg-white/5">Login</Link>}
          <Link href="/membership/register" onClick={() => setOpen(false)} className="mt-3 block rounded-full bg-sage px-5 py-3 text-center font-semibold text-forest">Join the Club</Link>
        </div>
      )}
    </header>
  );
}
