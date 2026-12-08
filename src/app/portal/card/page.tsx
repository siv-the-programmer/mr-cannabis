"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import MemberCard from "@/components/MemberCard";
import { Modal, btnPrimary, btnGhost, cardCls, Toast, Badge } from "@/components/ui";
import { Printer, Maximize2, ScanLine, MapPin } from "lucide-react";

export default function PortalCard() {
  const { db, currentMember } = useDemo();
  const [large, setLarge] = useState(false); const [toast, setToast] = useState<string | null>(null);
  if (!currentMember) return null;
  const m = currentMember;
  const myOut = db.enquiries.find(e => e.memberDbId === m.id && e.status === "Out for delivery");
  const myLastDelivery = [...db.enquiries].filter(e => e.memberDbId === m.id && e.status === "Delivered" && e.delivery?.deliveredAt)
    .sort((a, b) => +new Date(b.delivery!.deliveredAt!) - +new Date(a.delivery!.deliveredAt!))[0];
  const print = () => { setToast("Opening print view for your member card…"); setTimeout(() => window.print(), 350); };
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-3xl">My member card</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">Keep this page open on your phone at delivery. Your courier scans the QR code to verify you, and the completed delivery appears in your Enquiry History.</p>
      </div>

      {m.status === "Approved" ? <>
        <div className="mx-auto max-w-[560px]"><MemberCard member={m} large /></div>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button onClick={() => setLarge(true)} className={`${btnPrimary} w-full sm:w-auto`}><Maximize2 className="h-4 w-4" />View larger</button>
          <button onClick={print} className={`${btnGhost} w-full sm:w-auto`}><Printer className="h-4 w-4" />Print card</button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className={cardCls + " p-5"}>
            <h3 className="inline-flex items-center gap-2 font-display text-[17px] font-semibold tracking-tight text-ink"><ScanLine className="h-5 w-5 text-brass" />At delivery</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted">
              <li>When your enquiry is <strong className="text-ink">Out for delivery</strong>, open this card on your phone.{myOut ? <> <span className="text-ink">Right now: <strong>{myOut.ref}</strong> is out for delivery — show this QR when the courier arrives.</span></> : null}</li>
              <li>The courier scans your QR in the admin portal to verify your membership.</li>
              <li>Once scanned and confirmed, the delivery is marked complete with the time and GPS location — and shows in your Enquiry History.</li>
            </ol>
          </section>
          <section className={cardCls + " p-5"}>
            <h3 className="inline-flex items-center gap-2 font-display text-[17px] font-semibold tracking-tight text-ink"><MapPin className="h-5 w-5 text-brass" />Last delivery</h3>
            {myLastDelivery ? (
              <div className="mt-3 space-y-1.5 text-sm text-muted">
                <p className="font-mono text-brass">{myLastDelivery.ref} <Badge>Delivered</Badge></p>
                <p>Completed {new Date(myLastDelivery.delivery!.deliveredAt!).toLocaleString("en-ZA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} · verified by {myLastDelivery.delivery?.verifiedVia || "QR scan"}</p>
                {myLastDelivery.delivery?.gps
                  ? <p>GPS {myLastDelivery.delivery.gps.lat.toFixed(5)}, {myLastDelivery.delivery.gps.lng.toFixed(5)} (±{Math.round(myLastDelivery.delivery.gps.accuracyM)} m) — <a className="font-medium text-brass underline" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${myLastDelivery.delivery.gps.lat},${myLastDelivery.delivery.gps.lng}`}>view location</a></p>
                  : <p>GPS was not captured for this delivery.</p>}
              </div>
            ) : <p className="mt-3 text-sm leading-relaxed text-muted">No completed deliveries yet. When one is verified by QR scan, its time and GPS location will appear here.</p>}
            <p className="mt-4 border-t border-line pt-3.5 text-xs leading-relaxed text-muted">Status: <strong className="text-ink">{m.status}</strong> · Membership {m.membershipNumber}. This card shows your membership — it is not a legal permit or authorisation to purchase cannabis.</p>
          </section>
        </div>
      </> : <div className={cardCls + " p-6 text-center sm:p-7"}>
        <p className="font-display text-xl font-semibold tracking-tight text-ink">Your card is on its way</p>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-muted">Status: <strong className="text-ink">{m.status}</strong>. Your digital Mr Cannabis member card, membership number and Member ID appear here automatically once your application is approved{m.status === "Rejected" ? " — please contact support about the decision shown on your Membership page" : ""}.</p>
        <div className="mx-auto mt-6 max-w-[480px] opacity-60"><MemberCard member={m} /></div>
      </div>}

      <Modal open={large} onClose={() => setLarge(false)} title="Mr Cannabis Member Card">
        <MemberCard member={m} large />
        <p className="mt-4 text-center text-sm text-muted">Show this QR code to your courier at delivery.</p>
        <button onClick={print} className={`${btnPrimary} mt-4 w-full`}><Printer className="h-4 w-4" />Print this card</button>
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
