"use client";
import { useState } from "react";
import { FAQS } from "@/lib/data";
import { PageHead } from "@/components/ui";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [q, setQ] = useState("");
  const list = FAQS.filter(f => (f.q + f.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <PageHead eyebrow="Help Centre" title="Frequently asked questions" sub="Membership, the portal, the catalogue and WhatsApp enquiries — answered." />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search questions…" aria-label="Search questions" className="mx-auto mt-10 block w-full max-w-xl rounded-full border border-line bg-charcoal/70 px-5 py-3 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none" />
      <div className="mt-8 space-y-3">
        {list.map(f => { const i = FAQS.indexOf(f); return (
          <div key={f.q} className="rounded-2xl border border-line bg-pine/80">
            <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-cream" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-sage transition ${open === i ? "rotate-180" : ""}`} /></button>
            {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-muted2">{f.a}</p>}
          </div>); })}
        {list.length === 0 && <p className="text-center text-muted2 py-8">No questions match “{q}”. Try another search, or <Link className="text-sage underline" href="/contact">contact us</Link>.</p>}
      </div>
    </div>
  );
}
