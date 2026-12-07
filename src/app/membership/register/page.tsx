"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { inputCls, labelCls, btnPrimary, Field } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { isEmail, isPhone, passwordOk, ageFromDob } from "@/lib/utils";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import type { Member } from "@/lib/types";

const STEPS = ["Personal details", "Account details", "Additional details", "Review"];
export default function RegisterPage() {
  const { db, setDB } = useDemo();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [accepted, setAccepted] = useState(false);
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", phone: "", dob: "", username: "", password: "", confirm: "", city: "", additional: "" });
  const set = (k: string, v: string) => { setF(s => ({ ...s, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!f.firstName.trim()) e.firstName = "First name is required.";
      if (!f.lastName.trim()) e.lastName = "Last name is required.";
      if (!isEmail(f.email)) e.email = "Please enter a valid email address.";
      if (db.members.some(m => m.email.toLowerCase() === f.email.trim().toLowerCase())) e.email = "A demo account with this email already exists. Try logging in.";
      if (!isPhone(f.phone)) e.phone = "Please enter a valid mobile number.";
      if (!f.dob) e.dob = "Date of birth is required.";
      else if (ageFromDob(f.dob) < db.settings.minimumAge) e.dob = `You must be ${db.settings.minimumAge} or older to register (eligibility is configurable by the business).`;
    }
    if (s === 1) {
      if (f.username.trim().length < 3) e.username = "Username must be at least 3 characters.";
      if (db.members.some(m => m.username.toLowerCase() === f.username.trim().toLowerCase())) e.username = "That username is already taken in this demo.";
      if (!passwordOk(f.password)) e.password = "Password needs 8+ characters with at least one letter and one number.";
      if (f.password !== f.confirm) e.confirm = "Passwords do not match.";
    }
    setErrors(e); return Object.keys(e).length === 0;
  };
  const next = () => { if (validate(step)) setStep(s => Math.min(3, s + 1)); };

  const submit = () => {
    if (!accepted) { setErrors({ terms: "Please accept the privacy notice and membership terms to continue." }); return; }
    const ref = `MC-APP-2026-${String(300 + db.members.length).padStart(4, "0")}`;
    const member: Member = {
      id: `mem-${Date.now()}`, memberId: null, membershipNumber: null, applicationRef: ref,
      firstName: f.firstName.trim(), lastName: f.lastName.trim(), email: f.email.trim().toLowerCase(),
      phone: f.phone.trim(), dob: f.dob, city: f.city.trim(), username: f.username.trim().toLowerCase(),
      passwordDemo: f.password, status: "Pending", planId: db.plans.find(p => p.enabled)?.id || "club",
      applicationDate: new Date().toISOString(), additionalInfo: f.additional.trim(), internalNotes: [], avatarHue: Math.floor(Math.random() * 360),
      timeline: [{ date: new Date().toISOString(), text: "Application submitted (Pending Review)" }],
    };
    setDB(d => {
      d.members.unshift(member);
      d.notifications.unshift({ id: `n-${Date.now()}`, memberDbId: member.id, title: "Application received", body: `Your membership application ${ref} was received and is pending review.`, type: "Application received", date: new Date().toISOString(), read: false });
      d.session = { memberDbId: member.id, role: "member" };
      return d;
    });
    router.push("/portal");
  };

  const reviewRows: [string, string][] = [["Name", `${f.firstName} ${f.lastName}`], ["Email", f.email], ["Mobile", f.phone], ["Date of birth", f.dob], ["Username", f.username], ["City / area", f.city || "—"], ["Additional information", f.additional || "—"]];

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="flex justify-center"><Logo /></div>
      <h1 className="mt-8 text-center font-serif text-4xl text-cream">Join the Club</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted2">Create your Mr Cannabis membership account. Your application starts as <strong className="text-cream">Pending Review</strong> — a membership number is issued only on approval. Demo only: do not use a real password here.</p>
      <ol className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Registration progress">
        {STEPS.map((s, i) => <li key={s} className={`rounded-full px-4 py-2 text-xs font-semibold ${i <= step ? "bg-sage text-forest" : "border border-line text-muted2"}`}>{i + 1}. {s}</li>)}
      </ol>
      <div className="mt-8 rounded-3xl border border-line bg-pine/80 p-6 sm:p-8 shadow-soft">
        {step === 0 && <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name *" error={errors.firstName}><input className={inputCls} value={f.firstName} onChange={e => set("firstName", e.target.value)} autoComplete="given-name" /></Field>
          <Field label="Last name *" error={errors.lastName}><input className={inputCls} value={f.lastName} onChange={e => set("lastName", e.target.value)} autoComplete="family-name" /></Field>
          <Field label="Email *" error={errors.email}><input className={inputCls} type="email" value={f.email} onChange={e => set("email", e.target.value)} autoComplete="email" placeholder="you@example.co.za" /></Field>
          <Field label="Mobile number *" error={errors.phone}><input className={inputCls} value={f.phone} onChange={e => set("phone", e.target.value)} placeholder="082 000 0000" /></Field>
          <Field label={`Date of birth * (must be ${db.settings.minimumAge}+)`} error={errors.dob}><input className={inputCls} type="date" value={f.dob} onChange={e => set("dob", e.target.value)} /></Field>
        </div>}
        {step === 1 && <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Username *" error={errors.username}><input className={inputCls} value={f.username} onChange={e => set("username", e.target.value)} autoComplete="username" /></Field>
          <p className="text-xs text-muted2 self-end pb-3">Demo usernames are checked against existing demo accounts so you can see duplicate handling work.</p>
          <Field label="Password *" error={errors.password}><input className={inputCls} type="password" value={f.password} onChange={e => set("password", e.target.value)} autoComplete="new-password" /><span className="mt-1 block text-xs text-muted2">8+ characters, at least one letter and one number. Demo only.</span></Field>
          <Field label="Confirm password *" error={errors.confirm}><input className={inputCls} type="password" value={f.confirm} onChange={e => set("confirm", e.target.value)} autoComplete="new-password" /></Field>
        </div>}
        {step === 2 && <div className="grid gap-4">
          <Field label="City or area"><input className={inputCls} value={f.city} onChange={e => set("city", e.target.value)} placeholder="e.g. Sea Point, Cape Town" /></Field>
          <Field label="Profile picture (optional — initials avatar is used in this demo)"><input className={inputCls} type="file" accept="image/*" onChange={() => {}} aria-label="Optional profile picture upload (demo uses initials avatar)" /></Field>
          <Field label="Anything else we should know? (optional)"><textarea rows={4} className={inputCls} value={f.additional} onChange={e => set("additional", e.target.value)} /></Field>
        </div>}
        {step === 3 && <div>
          <dl className="divide-y divide-line rounded-2xl border border-line">{reviewRows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm"><dt className="text-muted2">{k}</dt><dd className="text-right text-cream">{v || "—"}</dd></div>)}</dl>
          <label className="mt-5 flex gap-3 text-sm text-muted2 leading-relaxed"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-[#A5CE8B]" />
            <span>I accept the <Link href="/privacy" className="text-sage underline">privacy notice</Link> and <Link href="/terms" className="text-sage underline">membership terms</Link>. I understand this is a demonstration account, my application will be reviewed, and a membership card does not authorise any purchase.</span></label>
          {errors.terms && <p className="mt-2 text-sm text-red-300" role="alert">{errors.terms}</p>}
        </div>}
        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <button disabled={step === 0} onClick={() => setStep(s => s - 1)} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-cream disabled:opacity-40 hover:bg-white/5"><ArrowLeft className="h-4 w-4" />Back</button>
          {step < 3 ? <button onClick={next} className={btnPrimary}>Continue <ArrowRight className="h-4 w-4" /></button>
            : <button onClick={submit} className={btnPrimary}><Check className="h-4 w-4" />Submit application</button>}
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-muted2">Already a member? <Link href="/membership/login" className="font-semibold text-sage hover:underline">Login</Link></p>
    </div>
  );
}
