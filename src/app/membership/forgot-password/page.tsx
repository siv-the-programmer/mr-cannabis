"use client";
import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { inputCls, labelCls, btnPrimary, cardCls } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { isEmail, passwordOk } from "@/lib/utils";
import { MailCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const { db, setDB } = useDemo();
  const [email, setEmail] = useState(""); const [step, setStep] = useState(0);
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState("");
  const member = db.members.find(m => m.email.toLowerCase() === email.trim().toLowerCase());

  const request = (e: React.FormEvent) => { e.preventDefault();
    if (!isEmail(email)) { setMsg("Please enter a valid email address."); return; }
    if (!member) { setMsg("No demo account was found with that email. Check the spelling, or register for a new account."); return; }
    setMsg(""); setStep(1);
  };
  const reset = (e: React.FormEvent) => { e.preventDefault();
    if (!passwordOk(pw)) { setMsg("Password needs 8+ characters with a letter and a number (demo rule)."); return; }
    if (pw !== pw2) { setMsg("Passwords do not match."); return; }
    setDB(d => { const m = d.members.find(x => x.id === member!.id); if (m) m.passwordDemo = pw; return d; });
    setStep(2); setMsg("");
  };
  return (
    <div className={`${cardCls} mx-auto mt-14 max-w-md p-7`}>
      <div className="flex justify-center"><Logo compact /></div>
      <h1 className="mt-6 text-center font-serif text-3xl text-cream">Password recovery</h1>
      <p className="mt-2 text-center text-sm text-muted2">Demonstration only — no email is sent. For demo accounts, pick a new demo password below.</p>
      {msg && <p className="mt-4 rounded-xl border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-200" role="alert">{msg}</p>}
      {step === 0 && <form onSubmit={request} className="mt-6 space-y-4">
        <div><label className={labelCls} htmlFor="fp-email">Account email</label><input id="fp-email" className={inputCls} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="thandi.mokoena@demo.co.za" /></div>
        <button className={`${btnPrimary} w-full`}>Find demo account</button>
      </form>}
      {step === 1 && <form onSubmit={reset} className="mt-6 space-y-4">
        <p className="text-sm text-muted2">Demo account found for <strong className="text-cream">{member?.firstName} {member?.lastName}</strong>. Choose a new demo password:</p>
        <div><label className={labelCls} htmlFor="fp-pw">New password</label><input id="fp-pw" className={inputCls} type="password" value={pw} onChange={e => setPw(e.target.value)} /></div>
        <div><label className={labelCls} htmlFor="fp-pw2">Confirm new password</label><input id="fp-pw2" className={inputCls} type="password" value={pw2} onChange={e => setPw2(e.target.value)} /></div>
        <button className={`${btnPrimary} w-full`}>Reset demo password</button>
      </form>}
      {step === 2 && <div className="mt-6 text-center">
        <MailCheck className="mx-auto h-10 w-10 text-sage" />
        <p className="mt-3 font-semibold text-cream">Demo password updated.</p>
        <p className="mt-1 text-sm text-muted2">In production this step would use a secure emailed reset link with server-side auth.</p>
        <Link href="/membership/login" className={`${btnPrimary} mt-5`}>Back to login</Link>
      </div>}
      <p className="mt-6 text-center text-sm text-muted2"><Link href="/membership/login" className="text-sage hover:underline">Back to login</Link></p>
    </div>
  );
}
