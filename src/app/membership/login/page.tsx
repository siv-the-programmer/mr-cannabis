"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Logo from "@/components/Logo";
import { inputCls, labelCls, btnPrimary, cardCls } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { KeyRound } from "lucide-react";

function LoginForm() {
  const { loginMember, db } = useDemo();
  const router = useRouter(); const sp = useSearchParams();
  const [id, setId] = useState(""); const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(true); const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => { e.preventDefault();
    const r = loginMember(id, pw);
    if (r) setErr(r); else router.push(sp.get("next") || "/portal");
  };
  const fill = (email: string) => { setId(email); setPw("Demo1234!"); setErr(""); };
  return (
    <form onSubmit={submit} className={`${cardCls} mx-auto mt-8 max-w-md p-7`}>
      <div className="flex justify-center"><Logo compact /></div>
      <h1 className="mt-6 text-center font-serif text-3xl text-cream">Member Login</h1>
      <p className="mt-2 text-center text-sm text-muted2">Mr Cannabis Membership Portal — demonstration login.</p>
      <div className="mt-6 space-y-4">
        <div><label className={labelCls} htmlFor="login-id">Email or username</label><input id="login-id" className={inputCls} value={id} onChange={e => setId(e.target.value)} autoComplete="username" required /></div>
        <div><label className={labelCls} htmlFor="login-pw">Password</label><input id="login-pw" className={inputCls} type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required /></div>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-muted2"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-4 w-4 accent-[#A5CE8B]" />Remember me</label>
        <Link href="/membership/forgot-password" className="text-sage hover:underline">Forgot password?</Link>
      </div>
      {err && <p className="mt-4 rounded-xl border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-200" role="alert">{err}</p>}
      <button type="submit" className={`${btnPrimary} mt-6 w-full`}><KeyRound className="h-4 w-4" />Login to portal</button>
      <div className="mt-6 rounded-2xl border border-dashed border-sage/40 bg-emerald2/15 p-4 text-sm">
        <p className="font-semibold text-cream">Demo credentials (tap to fill)</p>
        <button type="button" onClick={() => fill("thandi.mokoena@demo.co.za")} className="mt-2 block text-left text-sage hover:underline">Approved member — thandi.mokoena@demo.co.za / Demo1234!</button>
        <button type="button" onClick={() => fill("sipho.dlamini@demo.co.za")} className="mt-1 block text-left text-sage hover:underline">Pending member — sipho.dlamini@demo.co.za / Demo1234!</button>
        <p className="mt-2 text-xs text-muted2">Demo simulation only — this is not secure production authentication.{db.members.length ? "" : ""}</p>
      </div>
      <p className="mt-5 text-center text-sm text-muted2">Not a member yet? <Link href="/membership/register" className="font-semibold text-sage hover:underline">Join the Club</Link></p>
      <p className="mt-3 text-center text-xs text-muted2">Staff? <Link href="/admin/login" className="text-sage underline">Admin login (demo)</Link></p>
    </form>
  );
}
export default function LoginPage() { return <div className="mx-auto max-w-xl px-4 py-14 sm:px-6"><Suspense fallback={<p className="text-center text-muted2">Loading login…</p>}><LoginForm /></Suspense></div>; }
