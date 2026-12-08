"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";
import { useDemo } from "@/lib/store";
import { FAQS, catalogueImage } from "@/lib/data";
import { fmtR } from "@/lib/utils";
import { useState } from "react";

const STEPS = [
  ["01", "Create your account", "Register with your details. Your application reference (MC-APP-…) is generated immediately."],
  ["02", "We review your application", "Track it in your portal — Pending, Under Review, Approved. No payment is taken on this site."],
  ["03", "Get your membership & card", "On approval you receive a membership number, Member ID and this digital card, with a QR for delivery verification."],
  ["04", "Enquire, then show your QR", "Add listings to an enquiry and send it via WhatsApp. At delivery, open your card and the courier scans your QR to confirm."],
] as const;

export default function Home() {
  const { db, currentMember } = useDemo();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featured = [...db.catalogue.filter(c => c.featured), ...db.catalogue.filter(c => !c.featured)].slice(0, 6);

  return (
    <div>
      {/* HERO — mobile first: headline + actions first, photo below; side-by-side on desktop */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:pt-16 lg:pb-16">
        <div className="fade-up">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">Members club · Cape Town · 18+</p>
          <h1 className="mt-4 font-display text-[42px] leading-[1.02] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[68px]">Cannabis,<br />presented properly.</h1>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">Browse the current menu, apply for membership in minutes, and carry your club card on your phone. Enquiries go straight to WhatsApp — your details attached, no forms to retype.</p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/menu" className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-6 text-[15px] font-semibold text-white transition hover:bg-ink/85 sm:flex-none">Browse the menu <ArrowRight className="h-4 w-4" /></Link>
            <Link href={currentMember ? "/portal/card" : "/membership/register"} className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-lg border border-line bg-white px-6 text-[15px] font-semibold text-ink transition hover:bg-black/[0.04] sm:flex-none">{currentMember ? "Open my card" : "Join the club"}</Link>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-brass" />Application reviewed</span>
            <span aria-hidden>·</span><span>Enquire via WhatsApp</span>
            <span aria-hidden>·</span><span>QR-verified delivery</span>
          </p>
        </div>
        <figure className="relative mt-8 lg:mt-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bud-dark.jpg" alt="A cured cannabis bud photographed against black" className="h-[400px] w-full rounded-2xl object-cover object-[50%_30%] sm:h-[480px] lg:h-[600px]" />
          <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl bg-black/55 px-4 py-3 text-white backdrop-blur-sm sm:right-auto sm:gap-10">
            <span><span className="block font-display text-[15px] font-semibold">This season&apos;s flyer menu</span><span className="block text-[12px] text-white/70">Listings exactly as advertised · ZAR</span></span>
            <Link href="/menu" className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-3 py-2 text-[13px] font-semibold text-ink" aria-label="View the menu">View <ArrowUpRight className="h-4 w-4" /></Link>
          </figcaption>
        </figure>
      </section>

      {/* QUICK ACCESS — the three jobs, one tap each */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:pt-4" aria-label="Quick access">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { href: "/menu", title: "Browse the menu", sub: "Combos & strains — add to an enquiry in one tap", img: "/images/joint-buds.jpg", alt: "Cannabis buds with a rolled joint" },
            { href: currentMember ? "/portal/card" : "/membership/register", title: currentMember ? "My member card" : "Join the club", sub: currentMember ? "Your QR for delivery verification" : "Apply online — reference issued instantly", img: "/images/plant-dark.jpg", alt: "Cannabis plant in flower" },
            { href: "/portal/history", title: "Track an enquiry", sub: "History, delivery QR and completion record", img: "/images/table-prep.jpg", alt: "Preparing cannabis on a wooden table" },
          ].map(c => (
            <Link key={c.title} href={c.href} className="group relative flex min-h-[132px] items-end overflow-hidden rounded-xl border border-line bg-ink text-white shadow-soft sm:min-h-[168px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt={c.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-300 group-hover:opacity-70" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" aria-hidden />
              <span className="relative flex w-full items-end justify-between gap-3 p-4">
                <span><span className="block font-display text-[17px] font-semibold tracking-tight">{c.title}</span><span className="mt-0.5 block text-[12.5px] leading-snug text-white/75">{c.sub}</span></span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-white/80 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED CATALOGUE — swipeable rail on mobile, grid on desktop */}
      <section className="mx-auto max-w-7xl py-14 sm:px-6 lg:py-20">
        <div className="flex items-end justify-between gap-4 px-4 sm:px-0">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">Current menu</p>
            <h2 className="mt-2 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-4xl">From the flyer</h2>
          </div>
          <Link href="/menu" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-black/[0.04]">Full menu <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {featured.map(c => (
            <article key={c.id} className="w-[78%] shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-white shadow-soft sm:w-[46%] lg:w-auto">
              <Link href="/menu" className="block" aria-label={`${c.name} — view in menu`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={catalogueImage(c)} alt={`${c.name} — cannabis flower`} loading="lazy" className="h-44 w-full object-cover" />
              </Link>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[17px] leading-tight font-semibold tracking-tight text-ink">{c.name}</h3>
                  <span className="shrink-0 font-semibold text-ink">{fmtR(c.price)}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{c.composition.join(" · ")}</p>
                <Link href="/menu" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brass">View &amp; add <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
            </article>
          ))}
        </div>
        <p className="px-4 pt-2 text-xs text-muted sm:px-0">Prices in ZAR, exactly as advertised. Enquiries are sent via WhatsApp — no payment is taken on this website.</p>
      </section>

      {/* HOW IT WORKS + MEMBERSHIP */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">How it works</p>
            <h2 className="mt-2 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-4xl">Joined and delivered, without the runaround.</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hands-roll.jpg" alt="Hands preparing a cannabis roll" loading="lazy" className="mt-6 h-56 w-full rounded-xl object-cover sm:h-64" />
          </div>
          <ol className="divide-y divide-line self-start">
            {STEPS.map(([n, t, d]) => (
              <li key={n} className="flex gap-4 py-5 first:pt-0 lg:first:pt-5">
                <span className="font-mono text-[13px] font-semibold text-brass">{n}</span>
                <span><h3 className="font-display text-[17px] font-semibold tracking-tight text-ink">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></span>
              </li>
            ))}
            <li className="pt-6">
              <Link href="/membership" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-ink px-6 text-[15px] font-semibold text-white hover:bg-ink/85">Membership details <ArrowRight className="h-4 w-4" /></Link>
            </li>
          </ol>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <p className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">Questions</p>
        <h2 className="mt-2 text-center font-display text-[28px] font-semibold tracking-tight text-ink sm:text-4xl">Before you join</h2>
        <div className="mt-8 space-y-2.5">
          {FAQS.slice(0, 4).map((f, i) => (
            <div key={f.q} className="rounded-xl border border-line bg-white">
              <button className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-[15px] font-medium text-ink" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>{f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-brass transition ${openFaq === i ? "rotate-180" : ""}`} /></button>
              {openFaq === i && <p className="px-4 pb-4 text-sm leading-relaxed text-muted">{f.a}</p>}
            </div>
          ))}
        </div>
        <div className="mt-6 text-center"><Link href="/faq" className="inline-flex min-h-[44px] items-center font-semibold text-brass">See all FAQs <ArrowRight className="ml-1.5 h-4 w-4" /></Link></div>
      </section>

      {/* CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="relative overflow-hidden rounded-2xl bg-ink text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/plant-dark.jpg" alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" aria-hidden />
          <div className="relative px-5 py-12 sm:px-10 sm:py-16">
            <h2 className="max-w-md font-display text-[28px] leading-tight font-semibold tracking-tight sm:text-4xl">Talk to Mr Cannabis</h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/75">Questions about membership, the menu or a delivery? Message us on WhatsApp — {db.settings.whatsappDisplay} — or use the contact page.</p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a href={`https://wa.me/${db.settings.whatsappIntl}?text=${encodeURIComponent("Hello Mr Cannabis, I would like to find out more about membership.")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-white px-6 text-[15px] font-semibold text-ink hover:bg-white/90"><MessageCircle className="h-4 w-4" />WhatsApp us</a>
              <Link href="/contact" className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-white/35 px-6 text-[15px] font-semibold text-white hover:bg-white/10">Contact page</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
