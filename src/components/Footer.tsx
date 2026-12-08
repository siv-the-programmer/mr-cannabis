"use client";
import Link from "next/link";
import Logo from "./Logo";
import { useDemo } from "@/lib/store";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { waLink } from "@/lib/utils";

export default function Footer() {
  const { db } = useDemo();
  const s = db.settings;
  const linkCls = "inline-flex min-h-[40px] items-center text-sm text-white/75 hover:text-white";
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">{s.footerText}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/75"><MapPin className="h-4 w-4 text-brass2" />Cape Town, South Africa</p>
        </div>
        <nav aria-label="Website">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">Website</h3>
          <ul className="mt-3 space-y-0.5">
            <li><Link className={linkCls} href="/">Home</Link></li>
            <li><Link className={linkCls} href="/about">About Mr Cannabis</Link></li>
            <li><Link className={linkCls} href="/menu">Menu &amp; Catalogue</Link></li>
            <li><Link className={linkCls} href="/faq">FAQ</Link></li>
            <li><Link className={linkCls} href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Membership">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">Membership</h3>
          <ul className="mt-3 space-y-0.5">
            <li><Link className={linkCls} href="/membership">Membership information</Link></li>
            <li><Link className={linkCls} href="/membership/register">Join the club</Link></li>
            <li><Link className={linkCls} href="/membership/login">Member login</Link></li>
            <li><Link className={linkCls} href="/portal">Member portal</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">Contact</h3>
          <ul className="mt-3 space-y-0.5 text-sm text-white/75">
            <li><a className={`${linkCls} gap-2`} href={waLink(s.whatsappIntl, "Hello Mr Cannabis, I have a question about membership.")} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4 text-brass2" />WhatsApp {s.whatsappDisplay}</a></li>
            <li><a className={`${linkCls} gap-2`} href={`mailto:${s.contactEmail}`}><Mail className="h-4 w-4 text-brass2" />{s.contactEmail}</a></li>
            <li className="pt-1 text-white/50">Cape Town, South Africa</li>
          </ul>
          <ul className="mt-4 flex gap-5 text-sm text-white/55">
            <li><Link className="hover:text-white" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/45">
        © {new Date().getFullYear()} Mr Cannabis · Mr Cannabis Members Club. Cape Town, South Africa.
      </div>
    </footer>
  );
}
