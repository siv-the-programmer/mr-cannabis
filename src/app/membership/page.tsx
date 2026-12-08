"use client";
import Link from "next/link";
import { PageHead, cardCls, btnPrimary, btnGhost } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { Check, IdCard, ClipboardCheck, MessageCircle, ScanLine } from "lucide-react";

export default function MembershipPage() {
  const { db } = useDemo();
  const plan = db.plans.find(p => p.id === "club") || db.plans[0];
  const showPlan = plan?.enabled;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <PageHead eyebrow="Mr Cannabis Members Club" title="One plan. Every member." sub="There is a single Membership Plan at Mr Cannabis — one membership number, one digital card, one portal. Apply online, get reviewed, and you are in." />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/plant-dark.jpg" alt="Cannabis plant in flower against a dark background" className="mt-8 h-52 w-full rounded-xl object-cover sm:h-72" />

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { icon: ClipboardCheck, t: "How joining works", d: "Complete the four-step registration: personal details, account details, additional details, then review. Your application reference (MC-APP-…) is generated instantly." },
          { icon: IdCard, t: "Your membership number", d: "Once approved, you receive a permanent membership number (e.g. MC-1001), a Member ID and your digital card. They are added to every enquiry automatically — you never type them by hand." },
          { icon: ScanLine, t: "QR-verified delivery", d: "Keep your phone handy at delivery. Open your card, show the QR, and the courier scans it to verify you — your portal then shows the completed delivery with its time and GPS location." },
        ].map(c => (
          <article key={c.t} className={cardCls + " p-5"}>
            <c.icon className="h-6 w-6 text-brass" />
            <h2 className="mt-3 font-display text-[18px] font-semibold tracking-tight text-ink">{c.t}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.d}</p>
          </article>
        ))}
      </div>

      {/* THE single plan */}
      <section className="mt-12" aria-labelledby="membership-plan-heading">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">Membership</p>
        <h2 id="membership-plan-heading" className="mt-2 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-4xl">The Membership Plan</h2>
        {showPlan && plan ? (
          <div className={`${cardCls} mt-6 max-w-2xl p-6 ring-1 ring-ink/80 sm:p-8`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{plan.name}</h3>
                <p className="mt-1 text-[15px] font-semibold text-brass">{plan.displayPrice}</p>
              </div>
              <span className="rounded-md bg-ink px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-white uppercase">Everyone</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{plan.description}</p>
            <ul className="mt-5 space-y-2.5">{plan.benefits.map(b => <li key={b} className="flex gap-2.5 text-[15px] text-ink"><Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brass" />{b}</li>)}</ul>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Link href="/membership/register" className={`${btnPrimary} w-full sm:w-auto`}>Apply for the Membership Plan</Link>
              <Link href="/membership/login" className={`${btnGhost} w-full sm:w-auto`}>Existing member login</Link>
            </div>
          </div>
        ) : (
          <p className="mt-6 max-w-2xl rounded-xl border border-line bg-white p-6 text-sm leading-relaxed text-muted">Membership applications are currently paused. Please contact Mr Cannabis on WhatsApp 069 280 3838 to be notified when applications reopen.</p>
        )}
      </section>

      <section className={`${cardCls} mt-12 max-w-4xl p-6 sm:p-7`}>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">What we need from you</h2>
        <div className="mt-5 grid gap-3 text-sm text-muted sm:grid-cols-2">
          {["Full name and date of birth", "Email address and mobile number", "A username and secure password", "Your city or area (optional profile picture, too)", "Acceptance of the privacy notice and membership terms"].map(x => <p key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" />{x}</p>)}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted">Applications are reviewed by the Mr Cannabis team and move through Pending → Under Review → Approved (or Rejected, with an explanation). Creating an account or receiving a card does not authorise any purchase — please follow current South African law and the club&apos;s confirmed requirements.</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted"><MessageCircle className="h-4 w-4 text-brass" />Questions first? WhatsApp us on 069 280 3838.</p>
      </section>
    </div>
  );
}
