"use client";
import Link from "next/link";
import { PageHead, cardCls, btnPrimary, Badge } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { Check, IdCard, ClipboardCheck, MessageCircle } from "lucide-react";

export default function MembershipPage() {
  const { db } = useDemo();
  const plans = db.settings ? db.plans.filter(p => p.enabled) : [];
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <PageHead eyebrow="Mr Cannabis Members Club" title="Become a member" sub="A private members community with a digital membership card, a personal portal and a simple WhatsApp enquiry journey. All membership details below are configurable by the business in Admin → Settings." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          { icon: ClipboardCheck, t: "How registration works", d: "Complete the four-step registration: personal details, account details, additional details, then review. Your application reference (e.g. MC-APP-…) is generated instantly and saved to your account." },
          { icon: IdCard, t: "Membership numbers", d: "Once your application is approved, you receive a permanent membership number (e.g. MC-1001) and an internal Member ID. These identify you in your portal and are included automatically in every enquiry — you never type them by hand." },
          { icon: MessageCircle, t: "Accessing your account", d: "Log in any time to your portal to view your card, update your profile, track enquiries and read notifications. Need help? Message us on WhatsApp at 069 280 3838 or use the Support page in your portal." },
        ].map(c => (
          <article key={c.t} className={cardCls + " p-6"}><c.icon className="h-7 w-7 text-sage" /><h2 className="mt-3 font-serif text-xl text-cream">{c.t}</h2><p className="mt-2 text-sm leading-relaxed text-muted2">{c.d}</p></article>
        ))}
      </div>

      <section className="mt-16">
        <h2 className="text-center font-serif text-4xl text-cream">Membership plans</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted2">Illustrative demonstration tiers managed in Admin → Membership Plans. No fee or confirmed benefit is advertised until the business sets it.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map(p => (
            <article key={p.id} className={`${cardCls} p-7 ${p.featured ? "border-sage/60" : ""}`}>
              {p.featured && <Badge>Club Member</Badge>}
              <h3 className="mt-3 font-serif text-2xl text-cream">{p.name}</h3>
              <p className="mt-1 font-semibold text-sage">{p.displayPrice}</p>
              <p className="mt-3 text-sm text-muted2 leading-relaxed">{p.description}</p>
              <ul className="mt-5 space-y-2.5">{p.benefits.map(b => <li key={b} className="flex gap-2 text-sm text-cream/90"><Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />{b}</li>)}</ul>
            </article>
          ))}
          {plans.length === 0 && <p className="text-center text-muted2 md:col-span-3">No plans are currently enabled. The owner can enable plans in Admin → Membership Plans.</p>}
        </div>
      </section>

      <section className={`${cardCls} mx-auto mt-16 max-w-4xl p-7`}>
        <h2 className="font-serif text-3xl text-cream">What we need from you</h2>
        <div className="mt-5 grid gap-3 text-sm text-muted2 sm:grid-cols-2">
          {["Full name and date of birth","Email address and mobile number","A username and secure password","Your city or area (optional profile picture, too)","Acceptance of the privacy notice and membership terms"].map(x => <p key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />{x}</p>)}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted2">Applications are reviewed by the Mr Cannabis team and move through Pending → Under Review → Approved (or Rejected, with an explanation). Creating an account or receiving a card does not authorise any purchase — eligibility rules are configurable by the business and must be confirmed for live operations.</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <Link href="/membership/register" className={btnPrimary}>Apply for membership</Link>
          <Link href="/membership/login" className="inline-flex items-center rounded-full border border-sage/40 px-6 py-3 text-sm font-semibold text-cream hover:bg-white/5">Existing member login</Link>
        </div>
      </section>
    </div>
  );
}
