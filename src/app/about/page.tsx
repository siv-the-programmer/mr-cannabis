import Link from "next/link";
import { PageHead } from "@/components/ui";
import { Leaf, Users, Gem, HeartHandshake } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <PageHead eyebrow="About Mr Cannabis" title="A brand built on quality and community" sub="Mr Cannabis is a Cape Town-based lifestyle brand and private members club. This page introduces the brand philosophy — the owner can refine this copy at any time before launch." />
      <img src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1800&q=80" alt="Golden light over a green field" className="mt-12 h-[340px] w-full rounded-3xl object-cover" />
      <div className="mx-auto mt-14 grid max-w-5xl gap-10">
        <section>
          <h2 className="font-serif text-3xl text-cream">Our philosophy</h2>
          <p className="mt-4 leading-relaxed text-muted2">We believe a cannabis brand can be presented with the same care as a fine hospitality or lifestyle brand — considered, calm and professional. Every detail, from our catalogue presentation to the way we welcome new members, is designed to feel established and trustworthy.</p>
          <p className="mt-4 leading-relaxed text-muted2">Membership is at the heart of Mr Cannabis. Members carry a digital card, a unique membership number and a private portal — a modern, dignified way to belong to the community.</p>
        </section>
        <div className="grid gap-5 sm:grid-cols-2">
          {[
            { icon: Gem, t: "Quality-focused positioning", d: "We present listings exactly as advertised, keep information clear, and let quality speak for itself. No hype, no clutter." },
            { icon: Users, t: "Community", d: "The Members Club is a community first. Members connect with the brand through their portal, notifications and direct contact." },
            { icon: HeartHandshake, t: "Customer experience", d: "From registration to enquiry, every step is guided: your details are remembered, your references are tracked, and help is one message away." },
            { icon: Leaf, t: "Responsible presentation", d: "We communicate age eligibility and membership terms clearly, and we do not present a membership card as any form of legal authorisation." },
          ].map(c => (
            <article key={c.t} className="rounded-2xl border border-line bg-pine/70 p-6">
              <c.icon className="h-7 w-7 text-sage" /><h3 className="mt-3 font-serif text-xl text-cream">{c.t}</h3><p className="mt-2 text-sm leading-relaxed text-muted2">{c.d}</p>
            </article>
          ))}
        </div>
        <section className="rounded-2xl border border-line bg-pine/70 p-7">
          <h2 className="font-serif text-3xl text-cream">The membership community</h2>
          <p className="mt-4 leading-relaxed text-muted2">Joining the Mr Cannabis Members Club is simple: create an account, submit your application for review, and — once approved — receive your membership number and digital card. Your portal keeps your profile, notifications and enquiry history together.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/membership" className="rounded-full bg-sage px-6 py-3 text-sm font-semibold text-forest hover:bg-sagelight">How membership works</Link>
            <Link href="/membership/register" className="rounded-full border border-sage/40 px-6 py-3 text-sm font-semibold text-cream hover:bg-white/5">Apply for membership</Link>
          </div>
          <p className="mt-5 text-xs text-muted2">Note: no certifications, licences, awards or business history are claimed on this page. Copy is an editable brand placeholder for the owner to confirm.</p>
        </section>
      </div>
    </div>
  );
}
