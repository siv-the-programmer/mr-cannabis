"use client";
import Link from "next/link";
import { ArrowRight, Leaf, Users, Sparkles, ShieldCheck, MessageCircle, ChevronDown } from "lucide-react";
import { useDemo } from "@/lib/store";
import { FAQS } from "@/lib/data";
import { fmtR } from "@/lib/utils";
import { useState } from "react";

const VALUES = [
  { icon: Leaf, t: "Quality-focused", d: "A carefully curated catalogue presentation, with listings exactly as advertised on the Mr Cannabis flyer — editable by the owner at any time." },
  { icon: Users, t: "Community first", d: "A private members community built around belonging, conversation and a shared appreciation for a premium lifestyle brand." },
  { icon: ShieldCheck, t: "Responsible & professional", d: "Membership applications are reviewed, accounts are protected, and enquiries are handled clearly and transparently." },
];
const STEPS = [
  ["01", "Create your account", "Register online with your personal details. Your application reference is generated immediately."],
  ["02", "Application review", "Our team reviews your application. You can track its status — Pending, Under Review, Approved — in your portal."],
  ["03", "Receive your membership", "On approval you receive a membership number, Member ID and your digital Mr Cannabis Member Card."],
  ["04", "Enquire via WhatsApp", "Browse the catalogue, prepare an enquiry, and send it to us on WhatsApp with one tap. You always press Send yourself."],
];

export default function Home() {
  const { db } = useDemo();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featured = db.catalogue.filter(c => c.featured).concat(db.catalogue.filter(c => !c.featured)).slice(0, 3);
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80" alt="Deep green forest" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/70 via-forest/55 to-forest" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36 text-center fade-up">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-sage">Mr Cannabis · Members Club · Cape Town</p>
          <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl md:text-7xl font-bold leading-[1.05]">A Different Kind<br />of Experience.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-cream/85">Discover Mr Cannabis, explore our brand and become part of our members community.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/membership" className="inline-flex items-center gap-2 rounded-full bg-sage px-8 py-3.5 font-semibold text-forest hover:bg-sagelight">Explore Membership <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-8 py-3.5 font-semibold hover:bg-white/10">Discover Mr Cannabis</Link>
          </div>
          <p className="mt-8 text-xs text-cream/60">Frontend demonstration — catalogue enquiries are sent via WhatsApp. No online payments are processed here.</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Welcome to Mr Cannabis</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl font-bold leading-tight">A premium lifestyle brand, built around community.</h2>
          <p className="mt-5 text-muted2 leading-relaxed">Mr Cannabis is a Cape Town-based brand and private members community. Our members club brings together people who value quality, considered service and a refined experience — presented with the calm elegance of a modern private club.</p>
          <p className="mt-4 text-muted2 leading-relaxed">Browse our story, explore membership, and look through the current catalogue. When you are ready, join the club and carry your membership with you in your digital card.</p>
          <Link href="/about" className="mt-7 inline-flex items-center gap-2 font-semibold text-sage hover:underline">Our story <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80" alt="Sunlight through green leaves" className="rounded-3xl object-cover h-[420px] w-full" />
          <div className="absolute -bottom-6 left-6 rounded-2xl border border-line bg-pine px-6 py-4 shadow-card">
            <p className="font-serif text-2xl text-sage">Members Club</p><p className="text-sm text-muted2">Cape Town · South Africa</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-y border-line bg-pine/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="text-center max-w-2xl mx-auto"><p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Brand Values</p><h2 className="mt-3 font-serif text-4xl font-bold">Considered. Community. Quality.</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map(v => (
              <article key={v.t} className="rounded-2xl border border-line bg-forest p-7 hover:border-sage/50 transition">
                <v.icon className="h-8 w-8 text-sage" /><h3 className="mt-4 font-serif text-2xl">{v.t}</h3><p className="mt-3 text-sm leading-relaxed text-muted2">{v.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP BENEFITS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Membership Benefits</p>
          <h2 className="mt-3 font-serif text-4xl font-bold">Membership, done properly.</h2>
          <p className="mt-4 text-muted2 leading-relaxed">Every member receives a unique membership number and Member ID, a digital card, and a private portal for managing their account and enquiries.</p>
          <Link href="/membership" className="mt-6 inline-flex rounded-full bg-sage px-6 py-3 font-semibold text-forest hover:bg-sagelight">Explore Membership</Link>
        </div>
        <ul className="space-y-4">
          {[["Digital Member Card","Your Mr Cannabis Member Card with membership number, Member ID and demo QR — available in your portal, printable at any time."],
            ["Private Member Portal","Manage your profile, track your application, view notifications and follow your enquiry history in one place."],
            ["Effortless Enquiries","Your details are filled in automatically. Prepare an enquiry and send it to us on WhatsApp with your reference attached."],
            ["Member Community","Join a Cape Town members community — announcements and updates delivered through your portal."]].map(([t, d]) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-line bg-pine/70 p-5"><Sparkles className="mt-1 h-5 w-5 shrink-0 text-sage" /><div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted2 leading-relaxed">{d}</p></div></li>
          ))}
        </ul>
      </section>

      {/* FEATURED CATALOGUE */}
      <section className="border-y border-line bg-pine/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Featured Catalogue</p><h2 className="mt-2 font-serif text-4xl font-bold">From the current menu</h2><p className="mt-2 text-sm text-muted2">Listings as advertised on the Mr Cannabis flyer. Prices in ZAR.</p></div>
            <Link href="/menu" className="inline-flex items-center gap-2 font-semibold text-sage hover:underline">View full menu <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(c => (
              <article key={c.id} className="overflow-hidden rounded-2xl border border-line bg-forest hover:border-sage/50 transition">
                <div className="h-36 pixel-bg grid place-items-center" style={{ background: `linear-gradient(135deg, hsl(${c.hue} 35% 18%), hsl(${c.hue} 40% 10%))` }}><Leaf className="h-10 w-10 text-sage/70" /></div>
                <div className="p-6"><div className="flex justify-between gap-3"><h3 className="font-serif text-xl">{c.name}</h3><span className="font-bold text-sage">{fmtR(c.price)}</span></div>
                <p className="mt-2 text-sm text-muted2">{c.composition.join(" · ")}</p>
                <Link href="/menu" className="mt-4 inline-block text-sm font-semibold text-sage hover:underline">View details →</Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">How Membership Works</p><h2 className="mt-3 font-serif text-4xl font-bold">Four steps to the club</h2></div>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {STEPS.map(([n, t, d]) => <div key={n} className="rounded-2xl border border-line bg-pine/70 p-6"><p className="font-serif text-4xl text-sage/60">{n}</p><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-2 text-sm text-muted2 leading-relaxed">{d}</p></div>)}
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="border-y border-line bg-pine/50">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <div className="text-center"><p className="text-xs font-bold uppercase tracking-[0.3em] text-sage">Questions</p><h2 className="mt-3 font-serif text-4xl font-bold">Frequently asked questions</h2></div>
          <div className="mt-10 space-y-3">
            {FAQS.slice(0, 4).map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-line bg-forest">
                <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>{f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-sage transition ${openFaq === i ? "rotate-180" : ""}`} /></button>
                {openFaq === i && <p className="px-5 pb-5 text-sm leading-relaxed text-muted2">{f.a}</p>}
              </div>
            ))}
          </div>
          <div className="mt-6 text-center"><Link href="/faq" className="font-semibold text-sage hover:underline">See all FAQs →</Link></div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-line">
          <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=80" alt="Mist over green hills" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-forest/75" />
          <div className="relative px-6 py-16 text-center">
            <h2 className="font-serif text-4xl font-bold">Talk to Mr Cannabis</h2>
            <p className="mx-auto mt-3 max-w-xl text-cream/80">Questions about membership or the catalogue? Message us on WhatsApp — {db.settings.whatsappDisplay} — or visit the contact page.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a href={`https://wa.me/${db.settings.whatsappIntl}?text=${encodeURIComponent("Hello Mr Cannabis, I would like to find out more about membership.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3 font-semibold text-forest hover:bg-sagelight"><MessageCircle className="h-4 w-4" />WhatsApp us</a>
              <Link href="/contact" className="rounded-full border border-cream/40 px-7 py-3 font-semibold hover:bg-white/10">Contact page</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
