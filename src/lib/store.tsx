"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { DB, Member, Enquiry, GpsFix } from "./types";
import { seedDB, ADMIN, PLANS } from "./data";

const KEY = "mr-cannabis-db-v1";
type Ctx = {
  db: DB; ready: boolean;
  setDB: (up: (d: DB) => DB) => void;
  currentMember: Member | null;
  loginMember: (idOrEmail: string, pw: string) => string | null;
  loginAdmin: (email: string, pw: string) => string | null;
  logout: () => void;
  approveMember: (id: string) => void;
  setMemberStatus: (id: string, status: Member["status"], reason?: string) => void;
  updateMember: (id: string, patch: Partial<Member>) => void;
  createEnquiry: (items: Enquiry["items"], note: string) => Enquiry;
  dispatchEnquiry: (id: string, by: string) => void;
  completeDelivery: (id: string, by: string, via: "Camera QR scan" | "QR code entered manually", gps?: GpsFix | null, gpsNote?: string) => string | null;
  resetDemo: () => void;
};
const DemoCtx = createContext<Ctx | null>(null);
export const useDemo = () => { const c = useContext(DemoCtx); if (!c) throw new Error("DemoStore missing"); return c; };

function notify(d: DB, memberDbId: string | null, title: string, body: string, type: string) {
  d.notifications.unshift({ id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, memberDbId, title, body, type, date: new Date().toISOString(), read: false });
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [db, setDbState] = useState<DB>(() => seedDB());
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DB;
        // One-plan migration: collapse any legacy multi-tier demo data to the single Membership Plan.
        const legacy = !parsed.plans || parsed.plans.length !== 1 || parsed.plans[0]?.id !== "club" || parsed.plans[0]?.name !== "Membership Plan";
        if (legacy) {
          const oldPrice = parsed.plans?.find(x => x.id === "club")?.displayPrice;
          parsed.plans = PLANS.map(x => ({ ...x, benefits: [...x.benefits], ...(oldPrice && oldPrice !== "To be confirmed" ? { displayPrice: oldPrice } : {}) }));
          (parsed.members || []).forEach(m => { m.planId = "club"; });
        }
        if (parsed.settings?.announcement?.includes("demonstration website")) parsed.settings.announcement = "Welcome to the Mr Cannabis Members Club — browse the menu, apply for membership, and enquire via WhatsApp.";
        (parsed.enquiries || []).forEach(e => { if (e.source?.startsWith("Demo portal")) e.source = "Portal enquiry (recorded before WhatsApp handoff)"; });
        setDbState(parsed);
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} }, [db, ready]);
  const setDB = (up: (d: DB) => DB) => setDbState(prev => { const c = structuredClone(prev); return up(c); });

  const currentMember = useMemo(() => db.session?.role === "member" ? db.members.find(m => m.id === db.session!.memberDbId) ?? null : null, [db]);

  const value: Ctx = {
    db, ready, setDB, currentMember,
    loginMember(idOrEmail, pw) {
      const v = idOrEmail.trim().toLowerCase();
      const m = db.members.find(x => x.email.toLowerCase() === v || x.username.toLowerCase() === v);
      if (!m) return "No account found with that email or username.";
      if (m.passwordDemo !== pw) return "Incorrect password for this account.";
      setDB(d => { d.session = { memberDbId: m.id, role: "member" }; return d; });
      return null;
    },
    loginAdmin(email, pw) {
      if (email.trim().toLowerCase() === ADMIN.email && pw === ADMIN.password) {
        setDB(d => { d.session = { memberDbId: null, role: "admin" }; return d; }); return null;
      }
      return "Incorrect admin email or password. Check the spelling and try again.";
    },
    logout() { setDB(d => { d.session = null; return d; }); },
    approveMember(id) {
      setDB(d => {
        const m = d.members.find(x => x.id === id); if (!m) return d;
        if (!m.membershipNumber) {
          m.membershipNumber = `MC-${d.nextMembershipSeq++}`;
          m.memberId = `MC-M-${1000 + d.nextMembershipSeq}`;
        }
        m.status = "Approved"; m.approvedDate = m.approvedDate || new Date().toISOString(); m.joinDate = m.joinDate || new Date().toISOString();
        m.rejectionReason = undefined;
        m.timeline.push({ date: new Date().toISOString(), text: `Approved — membership ${m.membershipNumber} issued` });
        notify(d, m.id, "Application approved", `Welcome to the Mr Cannabis Members Club. Your membership number is ${m.membershipNumber} and your digital card is ready in your portal.`, "Application approved");
        return d;
      });
    },
    setMemberStatus(id, status, reason) {
      setDB(d => {
        const m = d.members.find(x => x.id === id); if (!m) return d;
        m.status = status;
        if (status === "Rejected") m.rejectionReason = reason || m.rejectionReason;
        m.timeline.push({ date: new Date().toISOString(), text: `Status changed to ${status}${status === "Rejected" && reason ? ` — ${reason}` : ""}` });
        notify(d, m.id, "Membership status changed", `Your membership status is now: ${status}.${reason ? " " + reason : ""}`, `Application ${status === "Rejected" ? "rejected" : "updated"}`);
        return d;
      });
    },
    updateMember(id, patch) { setDB(d => { const m = d.members.find(x => x.id === id); if (m) Object.assign(m, patch); return d; }); },
    createEnquiry(items, note) {
      const member = currentMember; if (!member) throw new Error("Sign in first");
      const ref = `MC-ENQ-2026-${String(db.nextEnquirySeq).padStart(4, "0")}`;
      const created: Enquiry = {
        id: `enq-${Date.now()}`, ref, memberDbId: member.id,
        customerName: `${member.firstName} ${member.lastName}`, membershipNumber: member.membershipNumber, memberId: member.memberId,
        phone: member.phone, email: member.email, date: new Date().toISOString(),
        items, note, status: "New", adminNotes: [],
        source: "Portal enquiry (recorded before WhatsApp handoff)",
      };
      setDB(d => {
        d.nextEnquirySeq++;
        d.enquiries.unshift(created);
        d.communications.unshift({ id: `comm-${Date.now()}`, customer: created.customerName, type: "Portal enquiry prepared (WhatsApp handoff)", date: created.date, reference: ref, notes: "Recorded locally before opening WhatsApp. Delivery is confirmed only if the customer presses Send in WhatsApp.", status: "New" });
        notify(d, member.id, "Enquiry recorded", `Enquiry ${ref} was recorded in your portal. Open WhatsApp and press Send to send it to Mr Cannabis.`, "Enquiry recorded");
        return d;
      });
      return created;
    },
    dispatchEnquiry(id, by) {
      setDB(d => {
        const e = d.enquiries.find(x => x.id === id); if (!e || e.status === "Delivered") return d;
        e.status = "Out for delivery";
        e.delivery = { status: "Out for delivery", dispatchedAt: new Date().toISOString(), dispatchedBy: by };
        const c = d.communications.find(x => x.reference === e.ref); if (c) c.status = "Out for delivery";
        notify(d, e.memberDbId, "Your delivery is on its way", `Enquiry ${e.ref} is out for delivery. Have your phone ready — open your digital member card in the portal and show the QR code when the courier arrives.`, "Delivery update");
        return d;
      });
    },
    completeDelivery(id, by, via, gps, gpsNote) {
      const target = db.enquiries.find(x => x.id === id);
      if (!target) return "Enquiry not found.";
      if (target.status === "Delivered") return `Enquiry ${target.ref} is already marked delivered.`;
      setDB(d => {
        const e = d.enquiries.find(x => x.id === id); if (!e) return d;
        const now = new Date().toISOString();
        e.status = "Delivered";
        e.delivery = { ...(e.delivery ?? {}), status: "Delivered", dispatchedAt: e.delivery?.dispatchedAt ?? now, dispatchedBy: e.delivery?.dispatchedBy ?? by, deliveredAt: now, deliveredBy: by, verifiedVia: via, gps: gps ?? null, gpsNote };
        e.adminNotes.push({ date: now, text: `Delivery completed — verified by ${via.toLowerCase()}${gps ? ` · GPS ${gps.lat.toFixed(5)}, ${gps.lng.toFixed(5)} (±${Math.round(gps.accuracyM)} m)` : " · GPS not captured"}` });
        const c = d.communications.find(x => x.reference === e.ref); if (c) c.status = "Delivered";
        else d.communications.unshift({ id: `comm-${Date.now()}`, customer: e.customerName, type: "Delivery completed — QR verified", date: now, reference: e.ref, notes: `Verified by ${via}. ${gps ? `GPS ${gps.lat.toFixed(5)}, ${gps.lng.toFixed(5)} (±${Math.round(gps.accuracyM)} m).` : gpsNote || "No GPS fix recorded."}`, status: "Delivered" });
        notify(d, e.memberDbId, "Delivery completed", `Your enquiry ${e.ref} was delivered and verified by QR scan${gps ? ` at ${gps.lat.toFixed(5)}, ${gps.lng.toFixed(5)}` : ""}. Thank you — see Enquiry History for the delivery record.`, "Delivery completed");
        return d;
      });
      return null;
    },
    resetDemo() { const s = seedDB(); setDbState(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} },
  };
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}
