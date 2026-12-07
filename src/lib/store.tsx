"use client";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { DB, Member, Enquiry } from "./types";
import { seedDB, ADMIN } from "./data";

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
    try { const raw = localStorage.getItem(KEY); if (raw) setDbState(JSON.parse(raw)); } catch {}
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
      if (!m) return "No demo account found with that email or username.";
      if (m.passwordDemo !== pw) return "Incorrect password for this demo account.";
      setDB(d => { d.session = { memberDbId: m.id, role: "member" }; return d; });
      return null;
    },
    loginAdmin(email, pw) {
      if (email.trim().toLowerCase() === ADMIN.email && pw === ADMIN.password) {
        setDB(d => { d.session = { memberDbId: null, role: "admin" }; return d; }); return null;
      }
      return "Incorrect admin email or password. Use the demo credentials shown on the login page.";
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
        source: "Demo portal enquiry (recorded locally before WhatsApp handoff)",
      };
      setDB(d => {
        d.nextEnquirySeq++;
        d.enquiries.unshift(created);
        d.communications.unshift({ id: `comm-${Date.now()}`, customer: created.customerName, type: "Portal enquiry prepared (WhatsApp handoff)", date: created.date, reference: ref, notes: "Recorded locally before opening WhatsApp. Delivery is confirmed only if the customer presses Send in WhatsApp.", status: "New" });
        notify(d, member.id, "Enquiry recorded", `Enquiry ${ref} was recorded in the demo portal. Open WhatsApp and press Send to send it to Mr Cannabis.`, "Enquiry recorded");
        return d;
      });
      return created;
    },
    resetDemo() { const s = seedDB(); setDbState(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} },
  };
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}
