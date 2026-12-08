import type { Enquiry, Member } from "./types";

/**
 * Demo QR payloads for member delivery verification.
 *
 * Member card QR:    MRCAN:MEMBER:<memberId>:<membershipNumber>:<checksum>
 * Delivery QR:       MRCAN:DELIVERY:<enquiryRef>:<memberId>:<checksum>
 *
 * The trailing checksum is a simple non-crypto integrity check so a random
 * QR code is rejected instead of matched. It is a FRONTEND DEMO safeguard
 * only — production must verify a server-signed, expiring token.
 */
function checksum(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}
const withCheck = (body: string) => `${body}:${checksum(body)}`;
const verify = (body: string, check: string) => checksum(body) === check.toUpperCase();

export function memberPayload(m: Pick<Member, "memberId" | "membershipNumber">): string | null {
  if (!m.memberId || !m.membershipNumber) return null;
  return withCheck(`MRCAN:MEMBER:${m.memberId}:${m.membershipNumber}`);
}

export function deliveryPayload(e: Pick<Enquiry, "ref">, memberDbId: string, memberId: string | null): string {
  return withCheck(`MRCAN:DELIVERY:${e.ref}:${memberId ?? memberDbId}`);
}

export type ParsedQr =
  | { kind: "member"; memberId: string; membershipNumber: string }
  | { kind: "delivery"; enquiryRef: string; memberId: string };

export function parseQr(raw: string): ParsedQr | null {
  const parts = raw.trim().toUpperCase().split(":");
  if (parts.length !== 5 || parts[0] !== "MRCAN") return null;
  const body = parts.slice(0, 4).join(":");
  if (!verify(body, parts[4])) return null;
  if (parts[1] === "MEMBER") return { kind: "member", memberId: parts[2], membershipNumber: parts[3] };
  if (parts[1] === "DELIVERY") return { kind: "delivery", enquiryRef: parts[2], memberId: parts[3] };
  return null;
}

/** Short human-readable code shown under the QR for manual entry (demo scanners without a camera). */
export function shortCode(payload: string): string {
  return payload.replace(/^MRCAN:/, "").replace(/:/g, " · ");
}
