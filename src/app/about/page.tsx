import Link from "next/link";
import { PageHead } from "@/components/ui";
import { ArrowRight } from "lucide-react";

const VALUES = [
  ["Quality, quietly", "Listings are presented exactly as advertised — real names, real quantities, real prices. No hype, no clutter."],
  ["Community first", "The Members Club is a community first. Members connect with the club through their portal, notifications and direct contact on WhatsApp."],
  ["Straightforward service", "Your details are remembered, your references are tracked, and your delivery is verified by QR at your door — a record you can see yourself."],
  ["Responsible, always", "Membership is for adults, applications are reviewed, and we communicate eligibility clearly. A member card identifies you — it is not a legal permit."],
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <PageHead eyebrow="About Mr Cannabis" title="A club built on quality and community" sub="Mr Cannabis is a Cape Town members club for people who appreciate good flower and straightforward service. One Membership Plan, a digital card on your phone, and enquiries that take seconds." />
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hands-roll.jpg" alt="Hands preparing a cannabis roll with fresh leaves" className="h-64 w-full rounded-xl object-cover sm:h-80 lg:h-full lg:min-h-[320px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/frosty-bud.jpg" alt="Close-up of a frosty cannabis bud in flower" loading="lazy" className="h-64 w-full rounded-xl object-cover object-[50%_35%] sm:h-80 lg:h-full lg:min-h-[320px]" />
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-12">
        <section>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brass">Our philosophy</p>
          <h2 className="mt-2 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-3xl">Calm, professional, member-first.</h2>
          <p className="mt-4 leading-relaxed text-muted">We believe a cannabis club should run like any good members&apos; club: clear information, a proper application process, and service that respects your time. Browse the menu on your phone, add what you want to an enquiry, send it on WhatsApp in the message we prepare for you — and when your delivery arrives, a quick QR scan on your member card confirms it. That record, with its time and GPS location, goes straight into your portal.</p>
          <p className="mt-4 leading-relaxed text-muted">Membership sits at the centre of everything: one Membership Plan, a permanent membership number and Member ID, a digital card with a QR code, and a portal that keeps your profile, notifications and enquiry history together.</p>
        </section>

        <section>
          <div className="divide-y divide-line border-y border-line">
            {VALUES.map(([t, d], i) => (
              <div key={t} className="flex gap-4 py-5">
                <span className="font-mono text-[13px] font-semibold text-brass">0{i + 1}</span>
                <div><h3 className="font-display text-[18px] font-semibold tracking-tight text-ink">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl bg-ink p-6 text-white sm:p-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight">The membership community</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">Joining is simple: create an account, send your application for review, and — once approved — receive your membership number and digital card. From there your portal handles the rest.</p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <Link href="/membership/register" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-white px-6 text-[15px] font-semibold text-ink hover:bg-white/90">Apply for membership <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/membership" className="inline-flex min-h-[50px] items-center justify-center rounded-lg border border-white/35 px-6 text-[15px] font-semibold text-white hover:bg-white/10">How membership works</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
