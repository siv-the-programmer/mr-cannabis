"use client";
import Link from "next/link";
import Logo from "./Logo";
import { useDemo } from "@/lib/store";
import { MessageCircle, Mail, MapPin } from "lucide-react";
import { waLink } from "@/lib/utils";

export default function Footer() {
  const { db } = useDemo();
  const s = db.settings;
  return (
    <footer className="border-t border-line bg-charcoal">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted2">{s.footerText}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-sage"><MapPin className="h-4 w-4" />Cape Town, South Africa</p>
        </div>
        <nav aria-label="Website">
          <h3 className="text-xs font-bold uppercase tracking-widest text-sage">Website</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
            <li><Link className="hover:text-sage" href="/">Home</Link></li>
            <li><Link className="hover:text-sage" href="/about">About Mr Cannabis</Link></li>
            <li><Link className="hover:text-sage" href="/menu">Menu & Catalogue</Link></li>
            <li><Link className="hover:text-sage" href="/faq">FAQ</Link></li>
            <li><Link className="hover:text-sage" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Membership">
          <h3 className="text-xs font-bold uppercase tracking-widest text-sage">Membership</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
            <li><Link className="hover:text-sage" href="/membership">Membership Information</Link></li>
            <li><Link className="hover:text-sage" href="/membership/register">Join the Club</Link></li>
            <li><Link className="hover:text-sage" href="/membership/login">Member Login</Link></li>
            <li><Link className="hover:text-sage" href="/portal">Member Portal</Link></li>
            <li><Link className="hover:text-sage" href="/admin/login">Admin Login (demo)</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-sage">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/85">
            <li><a className="inline-flex items-center gap-2 hover:text-sage" href={waLink(s.whatsappIntl, "Hello Mr Cannabis, I have a question about membership.")} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4 text-sage" />WhatsApp {s.whatsappDisplay}</a></li>
            <li><a className="inline-flex items-center gap-2 hover:text-sage" href={`mailto:${s.contactEmail}`}><Mail className="h-4 w-4 text-sage" />{s.contactEmail}</a></li>
            <li>Cape Town, South Africa</li>
          </ul>
          <ul className="mt-5 flex gap-4 text-sm text-muted2">
            <li><Link className="hover:text-sage" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-sage" href="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-4 py-5 text-center text-xs text-muted2">
        © {new Date().getFullYear()} Mr Cannabis · Mr Cannabis Members Club. Frontend demonstration — no online sales, payments or fulfilment are processed here.
      </div>
    </footer>
  );
}
