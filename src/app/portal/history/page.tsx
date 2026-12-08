"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { Badge, cardCls, Modal, Empty, btnPrimary, btnGhost } from "@/components/ui";
import { fmtR, fmtDateTime, buildWhatsAppMessage, waLink, mapsUrl } from "@/lib/utils";
import { deliveryPayload, shortCode } from "@/lib/qr";
import QrCode from "@/components/QrCode";
import { MessageCircle, Copy, Check, ScanLine, MapPin, Truck } from "lucide-react";
import type { Enquiry } from "@/lib/types";

function DeliverySection({ e }: { e: Enquiry }) {
  const d = e.delivery;
  if (e.status === "Delivered" && d?.deliveredAt) {
    return (
      <section className="rounded-xl border border-line bg-paper p-4" aria-label="Delivery record">
        <h3 className="inline-flex items-center gap-2 font-display text-[16px] font-semibold tracking-tight text-ink"><ScanLine className="h-[18px] w-[18px] text-brass" />Delivery completed</h3>
        <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
          <div><dt className="text-xs text-muted">Completed</dt><dd className="font-medium text-ink">{fmtDateTime(d.deliveredAt)}</dd></div>
          <div><dt className="text-xs text-muted">Verified by</dt><dd className="font-medium text-ink">{d.verifiedVia || "QR scan"}{d.deliveredBy ? ` · ${d.deliveredBy}` : ""}</dd></div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted">Location (GPS at handover)</dt>
            <dd className="font-medium text-ink">
              {d.gps ? <>{d.gps.lat.toFixed(5)}, {d.gps.lng.toFixed(5)} <span className="text-muted">(±{Math.round(d.gps.accuracyM)} m)</span> · <a className="text-brass underline" target="_blank" rel="noreferrer" href={mapsUrl(d.gps.lat, d.gps.lng)}>view on map</a></>
                : <span className="text-muted">{d.gpsNote || "GPS was not captured for this delivery."}</span>}
            </dd>
          </div>
          {d.dispatchedAt && <div><dt className="text-xs text-muted">Dispatched</dt><dd className="text-ink">{fmtDateTime(d.dispatchedAt)}{d.dispatchedBy ? ` · ${d.dispatchedBy}` : ""}</dd></div>}
        </dl>
      </section>
    );
  }
  if (e.status === "Out for delivery") {
    const payload = deliveryPayload(e, e.memberDbId, e.memberId);
    return (
      <section className="rounded-xl border border-line bg-ink p-4 text-white" aria-label="Show this QR at delivery">
        <h3 className="inline-flex items-center gap-2 font-display text-[16px] font-semibold tracking-tight"><Truck className="h-[18px] w-[18px] text-brass2" />Out for delivery — have your phone ready</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">When the courier arrives, open this page and show this QR code. They will scan it to verify you and mark the delivery complete.</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="rounded-xl bg-white p-2"><QrCode value={payload} className="h-32 w-32" label={`Delivery QR code for enquiry ${e.ref} — show this to the courier`} /></div>
          <div className="min-w-0 text-sm">
            <p className="font-mono text-[11px] tracking-wide text-white/50">ENQUIRY</p>
            <p className="font-mono font-medium">{e.ref}</p>
            <p className="mt-3 font-mono text-[11px] tracking-wide text-white/50">CODE</p>
            <p className="font-mono text-[12px] leading-relaxed break-words text-white/85">{shortCode(payload)}</p>
            {d?.dispatchedAt && <p className="mt-3 text-[12.5px] text-white/60">Dispatched {fmtDateTime(d.dispatchedAt)}{d.dispatchedBy ? ` · ${d.dispatchedBy}` : ""}</p>}
          </div>
        </div>
        <p className="mt-3.5 text-[12.5px] leading-relaxed text-white/55">No camera on the courier&apos;s scanner? They can type the code above instead — the result is the same verified record.</p>
      </section>
    );
  }
  return (
    <p className="flex items-start gap-2 rounded-xl border border-dashed border-line bg-paper px-4 py-3 text-[13px] leading-relaxed text-muted">
      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
      <span>When this enquiry is <strong className="text-ink">Out for delivery</strong>, a QR code will appear here. Have your phone ready — the courier scans it at your door, and the completed delivery (with time and GPS location) is recorded here.</span>
    </p>
  );
}

export default function PortalHistory() {
  const { db, currentMember } = useDemo();
  const [selId, setSelId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  if (!currentMember) return null;
  const mine = db.enquiries.filter(e => e.memberDbId === currentMember.id);
  const sel = selId ? mine.find(e => e.id === selId) ?? null : null;
  const msgFor = (e: Enquiry) => buildWhatsAppMessage({ name: e.customerName, membershipNumber: e.membershipNumber, memberId: e.memberId, phone: e.phone, ref: e.ref, date: fmtDateTime(e.date), items: e.items, note: e.note });
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-3xl">Enquiry History</h2>
        <p className="mt-1 text-sm text-muted">Every enquiry, its delivery QR when it is on its way, and the completed record afterwards.</p>
      </div>
      {mine.length === 0 ? <Empty title="No enquiries yet" body="Browse the menu and prepare an enquiry — it will appear here with its reference." /> :
      <div className="space-y-3">{mine.map(e => (
        <div key={e.id} className={`${cardCls} flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5`}>
          <div className="min-w-0"><p className="font-mono text-sm font-medium text-brass">{e.ref}</p><p className="mt-0.5 truncate text-sm text-ink">{e.items.map(i => `${i.name} ×${i.qty}`).join(" · ")}</p><p className="text-xs text-muted">{fmtDateTime(e.date)} · {fmtR(e.items.reduce((s, i) => s + i.price * i.qty, 0))}{e.status === "Delivered" && e.delivery?.deliveredAt ? ` · Delivered ${fmtDateTime(e.delivery.deliveredAt)}` : ""}</p></div>
          <div className="flex items-center gap-2.5"><Badge>{e.status}</Badge><button onClick={() => { setSelId(e.id); setCopied(false); }} className="inline-flex min-h-[44px] items-center rounded-lg border border-line bg-white px-4 text-sm font-medium text-ink hover:bg-black/[0.04]">Details</button></div>
        </div>))}</div>}
      <Modal open={!!sel} onClose={() => setSelId(null)} title={sel ? `Enquiry ${sel.ref}` : ""}>
        {sel && <div className="space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-between"><span className="text-sm text-muted">{fmtDateTime(sel.date)} · {sel.source}</span><Badge>{sel.status}</Badge></div>
          <DeliverySection e={sel} />
          <ul className="space-y-2">{sel.items.map((i, idx) => <li key={idx} className="flex justify-between rounded-lg border border-line px-3.5 py-2.5 text-sm"><span className="text-ink">{i.name} × {i.qty}</span><span className="font-medium text-ink">{fmtR(i.price * i.qty)}</span></li>)}</ul>
          <p className="flex justify-between text-sm font-semibold text-ink">Advertised total <span>{fmtR(sel.items.reduce((s, i) => s + i.price * i.qty, 0))}</span></p>
          {sel.note && <p className="text-sm text-muted"><strong className="text-ink">Your note:</strong> {sel.note}</p>}
          {sel.adminNotes.length > 0 && <p className="text-sm text-muted"><strong className="text-ink">Updates:</strong> {sel.adminNotes.map(n => n.text).join(" · ")}</p>}
          <pre className="whitespace-pre-wrap rounded-lg border border-line bg-paper p-4 text-sm leading-relaxed text-ink/90">{msgFor(sel)}</pre>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a href={waLink(db.settings.whatsappIntl, msgFor(sel))} target="_blank" rel="noreferrer" className={`${btnPrimary} w-full sm:w-auto`}><MessageCircle className="h-4 w-4" />Open in WhatsApp — press Send to send</a>
            <button className={`${btnGhost} w-full sm:w-auto`} onClick={async () => { try { await navigator.clipboard.writeText(msgFor(sel)); setCopied(true); } catch {} }}>{copied ? <Check className="h-4 w-4 text-brass" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="text-xs leading-relaxed text-muted">Opening WhatsApp does not submit this enquiry automatically — you must press Send in WhatsApp. Your enquiry is tracked here from preparation to QR-verified delivery.</p>
        </div>}
      </Modal>
    </div>
  );
}
