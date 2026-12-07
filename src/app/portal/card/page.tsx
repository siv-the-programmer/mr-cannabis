"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import MemberCard from "@/components/MemberCard";
import { Modal, btnPrimary, btnGhost, cardCls, Toast } from "@/components/ui";
import { Printer, Maximize2 } from "lucide-react";

export default function PortalCard() {
  const { currentMember } = useDemo();
  const [large, setLarge] = useState(false); const [toast, setToast] = useState<string | null>(null);
  if (!currentMember) return null;
  const m = currentMember;
  const print = () => { setToast("Opening print view for your demonstration card…"); setTimeout(() => window.print(), 350); };
  return (
    <div className="space-y-6">
      <h2 className="font-serif text-3xl text-cream">Mr Cannabis Member Card</h2>
      {m.status === "Approved" ? <>
        <MemberCard member={m} large />
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setLarge(true)} className={btnPrimary}><Maximize2 className="h-4 w-4" />View larger</button>
          <button onClick={print} className={btnGhost}><Printer className="h-4 w-4" />Print / download card</button>
        </div>
        <p className="text-xs leading-relaxed text-muted2">Demonstration credential only — this card is not a legal permit or authorisation to purchase cannabis. Status: <strong className="text-cream">{m.status}</strong> · Membership {m.membershipNumber}.</p>
      </> : <div className={cardCls + " p-7 text-center"}>
        <p className="font-serif text-2xl text-cream">Your card is on its way</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted2">Status: <strong className="text-cream">{m.status}</strong>. Your digital Mr Cannabis Member Card, membership number and Member ID appear here automatically once your application is approved{m.status === "Rejected" ? " — please contact support about the decision shown on your Membership page" : ""}.</p>
        <div className="mx-auto mt-7 max-w-md opacity-60"><MemberCard member={m} /></div>
      </div>}
      <Modal open={large} onClose={() => setLarge(false)} title="Mr Cannabis Member Card">
        <MemberCard member={m} large />
        <button onClick={print} className={`${btnPrimary} mt-5`}><Printer className="h-4 w-4" />Print this card</button>
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
