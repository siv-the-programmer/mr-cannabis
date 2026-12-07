"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { inputCls, labelCls, btnPrimary, cardCls } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const { loginAdmin } = useDemo();
  const router = useRouter();
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => { e.preventDefault(); const r = loginAdmin(email, pw); if (r) setErr(r); else router.push("/admin"); };
  return (
    <div className={`${cardCls} mx-auto mt-14 max-w-md p-7`}>
      <div className="flex justify-center"><Logo compact /></div>
      <h1 className="mt-6 text-center font-serif text-3xl text-cream inline-flex w-full items-center justify-center gap-2"><ShieldCheck className="h-7 w-7 text-sage" />Mr Cannabis Admin</h1>
      <p className="mt-2 text-center text-sm text-muted2">Frontend demonstration only — not a secure production system.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><label className={labelCls} htmlFor="a-email">Admin email</label><input id="a-email" className={inputCls} value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required /></div>
        <div><label className={labelCls} htmlFor="a-pw">Password</label><input id="a-pw" className={inputCls} type="password" value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" required /></div>
        {err && <p className="rounded-xl border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-200" role="alert">{err}</p>}
        <button type="submit" className={`${btnPrimary} w-full`}>Login to admin dashboard</button>
      </form>
      <div className="mt-6 rounded-2xl border border-dashed border-sage/40 bg-emerald2/15 p-4 text-sm">
        <p className="font-semibold text-cream">Demo admin credentials (tap to fill)</p>
        <button type="button" className="mt-1 text-sage hover:underline" onClick={() => { setEmail("admin@mrcannabis.co.za"); setPw("Admin1234!"); setErr(""); }}>admin@mrcannabis.co.za / Admin1234!</button>
      </div>
    </div>
  );
}
