"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, Modal, Empty, btnPrimary, btnGhost } from "@/components/ui";
import { fmtR, fmtDateTime, buildWhatsAppMessage, waLink } from "@/lib/utils";
import { MessageCircle, Copy, Check } from "lucide-react";
import type { Enquiry } from "@/lib/types";

export default function PortalHistory() {
  const { db, currentMember } = useDemo();
  const [sel, setSel] = useState<Enquiry | null>(null);
  const [copied, setCopied] = useState(false);
  if (!currentMember) return null;
  const mine = db.enquiries.filter(e => e.memberDbId === currentMember.id);
  const msgFor = (e: Enquiry) => buildWhatsAppMessage({ name: e.customerName, membershipNumber: e.membershipNumber, memberId: e.memberId, phone: e.phone, ref: e.ref, date: fmtDateTime(e.date), items: e.items, note: e.note });
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-3xl text-cream">Enquiry History</h2>
      {mine.length === 0 ? <Empty title="No enquiries yet" body="Browse the menu and prepare an enquiry — it will appear here with its reference." /> :
      <div className="space-y-3">{mine.map(e => (
        <div key={e.id} className={`${cardCls} flex flex-wrap items-center justify-between gap-3 p-5`}>
          <div><p className="font-mono text-sm text-sage">{e.ref}</p><p className="text-sm text-cream">{e.items.map(i => `${i.name} ×${i.qty}`).join(" · ")}</p><p className="text-xs text-muted2">{fmtDateTime(e.date)} · {fmtR(e.items.reduce((s, i) => s + i.price * i.qty, 0))}</p></div>
          <div className="flex items-center gap-3"><Badge>{e.status}</Badge><button onClick={() => { setSel(e); setCopied(false); }} className="rounded-full border border-line px-4 py-2 text-sm hover:bg-white/5">Details</button></div>
        </div>))}</div>}
      <Modal open={!!sel} onClose={() => setSel(null)} title={sel ? `Enquiry ${sel.ref}` : ""}>
        {sel && <div>
          <div className="flex flex-wrap gap-2 items-center justify-between"><span className="text-sm text-muted2">{fmtDateTime(sel.date)} · {sel.source}</span><Badge>{sel.status}</Badge></div>
          <ul className="mt-4 space-y-2">{sel.items.map((i, idx) => <li key={idx} className="flex justify-between rounded-xl border border-line px-4 py-2.5 text-sm"><span className="text-cream">{i.name} × {i.qty}</span><span className="text-sage">{fmtR(i.price * i.qty)}</span></li>)}</ul>
          {sel.note && <p className="mt-4 text-sm text-muted2"><strong className="text-cream">Your note:</strong> {sel.note}</p>}
          {sel.adminNotes.length > 0 && <p className="mt-3 text-sm text-muted2"><strong className="text-cream">Updates:</strong> {sel.adminNotes.map(n => n.text).join(" · ")}</p>}
          <pre className="mt-5 whitespace-pre-wrap rounded-2xl border border-line bg-charcoal p-4 text-sm text-cream/90">{msgFor(sel)}</pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={waLink(db.settings.whatsappIntl, msgFor(sel))} target="_blank" rel="noreferrer" className={btnPrimary}><MessageCircle className="h-4 w-4" />Open in WhatsApp — press Send to send</a>
            <button className={btnGhost} onClick={async () => { try { await navigator.clipboard.writeText(msgFor(sel)); setCopied(true); } catch {} }}>{copied ? <Check className="h-4 w-4 text-sage" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="mt-3 text-xs text-muted2">Opening WhatsApp does not submit this enquiry automatically — you must press Send in WhatsApp. This demo records the enquiry locally; delivery can only be confirmed in WhatsApp itself.</p>
        </div>}
      </Modal>
    </div>
  );
}
