"use client";
import { useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { FAQS } from "@/lib/data";
import { cardCls, btnPrimary, inputCls, labelCls } from "@/components/ui";
import { waLink } from "@/lib/utils";
import { MessageCircle, ChevronDown, Send } from "lucide-react";

export default function PortalSupport() {
  const { db, currentMember } = useDemo();
  const [open, setOpen] = useState<number | null>(0);
  const [msg, setMsg] = useState(""); const [sent, setSent] = useState(false);
  if (!currentMember) return null;
  const wa = waLink(db.settings.whatsappIntl, `Hello Mr Cannabis,\n\nName: ${currentMember.firstName} ${currentMember.lastName}\nMembership Number: ${currentMember.membershipNumber ?? "Pending"}\nMember ID: ${currentMember.memberId ?? "Pending"}\n\n${msg || "I need help with my membership."}`);
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl text-cream">Support & Help</h2>
      <a href={waLink(db.settings.whatsappIntl, `Hello Mr Cannabis, I need help with my membership (${currentMember.membershipNumber ?? "pending"}).`)} target="_blank" rel="noreferrer" className={`${cardCls} flex items-center gap-4 p-5 hover:border-sage/50 transition`}>
        <MessageCircle className="h-7 w-7 shrink-0 text-sage" /><span><span className="block font-semibold text-cream">WhatsApp us — {db.settings.whatsappDisplay}</span><span className="text-sm text-muted2">Your membership details are included automatically. You press Send in WhatsApp.</span></span>
      </a>
      <form className={cardCls + " p-6"} onSubmit={e => { e.preventDefault(); if (msg.trim()) setSent(true); }}>
        <h3 className="font-serif text-xl text-cream">Prepare a support message</h3>
        {sent ? <div className="mt-4 rounded-2xl border border-sage/40 bg-emerald2/20 p-4 text-sm text-cream">Ready — open WhatsApp below and press Send to deliver it. <a className="ml-2 font-semibold text-sage underline" href={wa} target="_blank" rel="noreferrer">Open WhatsApp</a></div>
        : <><label className={labelCls + " mt-4"} htmlFor="sup-msg">How can we help?</label>
          <textarea id="sup-msg" rows={4} className={inputCls} value={msg} onChange={e => setMsg(e.target.value)} placeholder="Describe your question…" />
          <button className={`${btnPrimary} mt-4`}><Send className="h-4 w-4" />Prepare WhatsApp message</button></>}
      </form>
      <section>
        <h3 className="font-serif text-2xl text-cream">Frequently asked questions</h3>
        <div className="mt-4 space-y-3">{FAQS.map((f, i) => (
          <div key={f.q} className="rounded-2xl border border-line bg-pine/80">
            <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-cream" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-sage transition ${open === i ? "rotate-180" : ""}`} /></button>
            {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-muted2">{f.a}</p>}
          </div>))}</div>
        <p className="mt-4 text-sm text-muted2">Still stuck? <Link href="/contact" className="text-sage underline">Contact page</Link> · Email {db.settings.contactEmail}</p>
      </section>
    </div>
  );
}
