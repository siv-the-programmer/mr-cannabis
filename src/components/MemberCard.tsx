import type { Member } from "@/lib/types";
import { fmtDate } from "@/lib/utils";
import { memberPayload, shortCode } from "@/lib/qr";
import QrCode from "./QrCode";
import { Nfc } from "lucide-react";

/**
 * Digital member card — matte black, brass foil details, photographic texture.
 * The QR is a real scannable code (member identity payload, see lib/qr.ts)
 * that couriers scan in Admin → Deliveries to verify the member at handover.
 */
export default function MemberCard({ member, large = false }: { member: Member; large?: boolean }) {
  const payload = memberPayload(member);
  return (
    <div id="member-card-print" className={`relative overflow-hidden rounded-[20px] bg-charcoal text-white shadow-card ring-1 ring-white/10 ${large ? "p-6 sm:p-8" : "p-5 sm:p-6"}`}>
      {/* photographic texture, kept dark so type stays crisp */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/frosty-purple.jpg" alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" aria-hidden />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white font-display text-[14px] font-bold text-ink ring-1 ring-white/20" aria-hidden>
            M<span className="absolute right-1 bottom-1 h-1.5 w-1.5 rounded-full bg-brass" />
          </span>
          <div className="leading-none">
            <p className="font-display text-[15px] font-bold tracking-wide">MR CANNABIS</p>
            <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.24em] text-brass2">Members Club · Cape Town</p>
          </div>
        </div>
        <span className="inline-flex items-center rounded-md border border-white/25 bg-white/10 px-2 py-1 font-mono text-[9.5px] font-semibold tracking-[0.16em] uppercase">{member.status}</span>
      </div>

      <div className="relative mt-6 flex items-center justify-between gap-3 sm:mt-7">
        <div className="flex items-center gap-3" aria-hidden>
          <span className="grid h-9 w-12 place-items-center rounded-[7px] bg-gradient-to-br from-brass2 via-[#A8843F] to-brass shadow-inner ring-1 ring-black/30">
            <span className="block h-[18px] w-8 rounded-[4px] border border-black/35" />
          </span>
          <Nfc className="h-5 w-5 rotate-90 text-white/60" />
        </div>
        <div className="text-right">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/45">Membership No.</p>
          <p className={`mt-1 font-mono font-medium tracking-[0.14em] text-white ${large ? "text-[22px] sm:text-2xl" : "text-[17px] sm:text-lg"}`}>{member.membershipNumber ?? "PENDING"}</p>
        </div>
      </div>

      <div className="relative mt-6 flex items-end justify-between gap-4 sm:mt-7">
        <div className="min-w-0">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-white/45">Member</p>
          <p className={`mt-1 truncate font-display font-semibold tracking-tight text-white ${large ? "text-2xl" : "text-[19px]"}`}>{member.firstName} {member.lastName}</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <div><p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/45">Member ID</p><p className="mt-0.5 font-mono text-[12.5px] text-white/90">{member.memberId ?? "—"}</p></div>
            <div><p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/45">Joined</p><p className="mt-0.5 text-[12.5px] text-white/90">{fmtDate(member.joinDate || member.approvedDate)}</p></div>
            <div className="hidden sm:block"><p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/45">Application</p><p className="mt-0.5 font-mono text-[12.5px] text-white/90">{member.applicationRef}</p></div>
          </div>
        </div>
        <div className="shrink-0 text-center">
          <div className="rounded-xl bg-white p-1.5 shadow">
            <QrCode value={payload} className={large ? "h-28 w-28" : "h-20 w-20"} label={payload ? `Member QR code for ${member.firstName} ${member.lastName} — show this at delivery` : "Member QR code — issued on approval"} />
          </div>
          {payload && <p className="mt-1.5 max-w-[110px] font-mono text-[8px] leading-tight break-words text-white/50">{shortCode(payload)}</p>}
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/12 pt-3.5">
        <p className="text-[10px] leading-snug text-white/45">Show this QR at delivery for courier verification. Not a legal permit.</p>
        <p className="shrink-0 font-mono text-[9px] tracking-[0.18em] text-brass2/90 uppercase">Est. Cape Town</p>
      </div>
      <style>{`@media print { body * { visibility: hidden; } #member-card-print, #member-card-print * { visibility: visible; } #member-card-print { position: fixed; inset: 24px; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`}</style>
    </div>
  );
}
