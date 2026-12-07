import type { Member } from "@/lib/types";
import { fmtDate, initials } from "@/lib/utils";
import { Leaf, ShieldCheck } from "lucide-react";

/** Deterministic decorative QR-like placeholder (demo credential only). */
function Qr({ seed }: { seed: string }) {
  const cells = Array.from({ length: 81 }, (_, i) => ((i * 7 + seed.length * 13 + i * i) % 5) < 2);
  return (
    <svg viewBox="0 0 9 9" className="h-20 w-20 rounded-lg bg-cream p-1.5" aria-label="Demo QR code placeholder" role="img">
      {cells.map((on, i) => on && <rect key={i} x={i % 9} y={Math.floor(i / 9)} width="1" height="1" fill="#101A13" />)}
      <rect x="0" y="0" width="3" height="3" fill="none" stroke="#101A13" strokeWidth="0.8" />
      <rect x="6" y="0" width="3" height="3" fill="none" stroke="#101A13" strokeWidth="0.8" />
      <rect x="0" y="6" width="3" height="3" fill="none" stroke="#101A13" strokeWidth="0.8" />
    </svg>
  );
}

export default function MemberCard({ member, large = false }: { member: Member; large?: boolean }) {
  return (
    <div id="member-card-print" className={`relative overflow-hidden rounded-3xl border border-sage/30 bg-gradient-to-br from-[#1B3320] via-forest to-charcoal shadow-card ${large ? "p-8" : "p-6"}`}>
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sage/10 blur-2xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-emerald2/30 blur-2xl" aria-hidden />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-sage/50"><Leaf className="h-5 w-5 text-sage" /></span>
          <div>
            <p className="font-serif text-lg font-bold tracking-wide text-cream">MR CANNABIS</p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-sage">Members Club · Digital Card</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 px-3 py-1 text-[11px] font-semibold text-sage"><ShieldCheck className="h-3.5 w-3.5" />{member.status.toUpperCase()}</span>
      </div>
      <div className="relative mt-8 flex flex-wrap items-end justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-sage/50 text-xl font-bold text-cream" style={{ background: `hsl(${member.avatarHue} 35% 28%)` }} aria-hidden>
            {initials(member.firstName, member.lastName)}
          </span>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted2">Member</p>
            <p className="font-serif text-2xl text-cream">{member.firstName} {member.lastName}</p>
            <p className="text-sm text-sage">{member.city || "South Africa"}</p>
          </div>
        </div>
        <Qr seed={member.membershipNumber || member.applicationRef} />
      </div>
      <div className="relative mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm sm:grid-cols-4">
        <div><p className="text-[10px] uppercase tracking-wider text-muted2">Membership No.</p><p className="mt-1 font-mono text-cream">{member.membershipNumber ?? "Pending"}</p></div>
        <div><p className="text-[10px] uppercase tracking-wider text-muted2">Member ID</p><p className="mt-1 font-mono text-cream">{member.memberId ?? "Pending"}</p></div>
        <div><p className="text-[10px] uppercase tracking-wider text-muted2">Application</p><p className="mt-1 font-mono text-cream">{member.applicationRef}</p></div>
        <div><p className="text-[10px] uppercase tracking-wider text-muted2">Joined</p><p className="mt-1 text-cream">{fmtDate(member.joinDate || member.approvedDate)}</p></div>
      </div>
      <p className="relative mt-5 text-[11px] text-muted2">Demonstration credential only — this card is not a legal permit or authorisation. · Mr Cannabis, Cape Town</p>
      <style>{`@media print { body * { visibility: hidden; } #member-card-print, #member-card-print * { visibility: visible; } #member-card-print { position: fixed; inset: 24px; } }`}</style>
    </div>
  );
}
