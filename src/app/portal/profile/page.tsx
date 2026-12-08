"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { inputCls, labelCls, btnPrimary, cardCls, Field, Toast } from "@/components/ui";
import { isEmail, isPhone, initials } from "@/lib/utils";
import { Save } from "lucide-react";

export default function PortalProfile() {
  const { db, currentMember, updateMember } = useDemo();
  const m = currentMember;
  const [f, setF] = useState(m ? { firstName: m.firstName, lastName: m.lastName, email: m.email, phone: m.phone, username: m.username, city: m.city } : { firstName: "", lastName: "", email: "", phone: "", username: "", city: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);
  if (!m) return null;
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  const save = (e: React.FormEvent) => { e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.firstName.trim()) er.firstName = "First name is required.";
    if (!f.lastName.trim()) er.lastName = "Last name is required.";
    if (!isEmail(f.email)) er.email = "Please enter a valid email address.";
    if (db.members.some(x => x.id !== m.id && x.email.toLowerCase() === f.email.trim().toLowerCase())) er.email = "Another account uses this email.";
    if (!isPhone(f.phone)) er.phone = "Please enter a valid mobile number.";
    if (db.members.some(x => x.id !== m.id && x.username.toLowerCase() === f.username.trim().toLowerCase())) er.username = "Another account uses this username.";
    setErrs(er); if (Object.keys(er).length) return;
    updateMember(m.id, { firstName: f.firstName.trim(), lastName: f.lastName.trim(), email: f.email.trim().toLowerCase(), phone: f.phone.trim(), username: f.username.trim().toLowerCase(), city: f.city.trim() });
    setToast("Profile saved — your card and portal reflect the changes.");
    setTimeout(() => setToast(null), 3200);
  };
  return (
    <form onSubmit={save} className={cardCls + " p-6"}>
      <div className="flex items-center gap-4">
        <span className="grid h-16 w-16 place-items-center rounded-full text-xl font-bold text-white" style={{ background: `hsl(${m.avatarHue} 18% 32%)` }}>{initials(f.firstName || m.firstName, f.lastName || m.lastName)}</span>
        <div><h2 className="font-display text-2xl text-ink">Edit profile</h2><p className="text-xs text-muted">Your initials are shown until a profile picture is added. Membership number & Member ID cannot be changed.</p></div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="First name *" error={errs.firstName}><input className={inputCls} value={f.firstName} onChange={e => set("firstName", e.target.value)} /></Field>
        <Field label="Last name *" error={errs.lastName}><input className={inputCls} value={f.lastName} onChange={e => set("lastName", e.target.value)} /></Field>
        <Field label="Email *" error={errs.email}><input className={inputCls} type="email" value={f.email} onChange={e => set("email", e.target.value)} /></Field>
        <Field label="Phone number *" error={errs.phone}><input className={inputCls} value={f.phone} onChange={e => set("phone", e.target.value)} /></Field>
        <Field label="Username" error={errs.username}><input className={inputCls} value={f.username} onChange={e => set("username", e.target.value)} /></Field>
        <Field label="City or area"><input className={inputCls} value={f.city} onChange={e => set("city", e.target.value)} placeholder="Cape Town" /></Field>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div><span className={labelCls}>Membership number (locked)</span><input className={inputCls + " opacity-60"} value={m.membershipNumber ?? "Pending approval"} disabled /></div>
        <div><span className={labelCls}>Member ID (locked)</span><input className={inputCls + " opacity-60"} value={m.memberId ?? "Pending approval"} disabled /></div>
      </div>
      <button type="submit" className={`${btnPrimary} mt-6`}><Save className="h-4 w-4" />Save changes</button>
      <Toast msg={toast} />
    </form>
  );
}
