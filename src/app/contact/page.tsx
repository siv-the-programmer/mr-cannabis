"use client";
import { useState } from "react";
import { PageHead, inputCls, labelCls, btnPrimary, cardCls } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { MessageCircle, Mail, MapPin, Send } from "lucide-react";
import { waLink } from "@/lib/utils";

export default function ContactPage() {
  const { db, currentMember } = useDemo();
  const s = db.settings;
  const [form, setForm] = useState({ name: currentMember ? `${currentMember.firstName} ${currentMember.lastName}` : "", email: currentMember?.email || "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const wa = waLink(s.whatsappIntl, `Hello Mr Cannabis,\n\nName: ${form.name || "—"}\nEmail: ${form.email || "—"}\nSubject: ${form.subject || "General enquiry"}\n\n${form.message || ""}`);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <PageHead eyebrow="Contact" title="Talk to Mr Cannabis" sub="Cape Town, South Africa. The fastest way to reach us is WhatsApp — your message opens pre-filled, and you press Send." />
      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <aside className="space-y-4 lg:col-span-2">
          <a href={waLink(s.whatsappIntl, "Hello Mr Cannabis, I have a question.")} target="_blank" rel="noreferrer" className={`${cardCls} flex items-center gap-4 p-5 hover:border-sage/50 transition`}>
            <MessageCircle className="h-7 w-7 text-sage" /><span><span className="block font-semibold text-cream">WhatsApp</span><span className="text-sm text-muted2">{s.whatsappDisplay} · Tap to chat</span></span>
          </a>
          <a href={`mailto:${s.contactEmail}`} className={`${cardCls} flex items-center gap-4 p-5 hover:border-sage/50 transition`}>
            <Mail className="h-7 w-7 text-sage" /><span><span className="block font-semibold text-cream">Email</span><span className="text-sm text-muted2">{s.contactEmail}</span></span>
          </a>
          <div className={`${cardCls} flex items-center gap-4 p-5`}>
            <MapPin className="h-7 w-7 text-sage" /><span><span className="block font-semibold text-cream">Location</span><span className="text-sm text-muted2">Cape Town, South Africa</span></span>
          </div>
          <p className="text-xs leading-relaxed text-muted2">Members: include your enquiry reference (MC-ENQ-…) if you have one — you will find it in your portal under Enquiry History.</p>
        </aside>
        <form className={`${cardCls} p-6 lg:col-span-3`} onSubmit={e => { e.preventDefault();
            if (!form.name.trim() || !form.message.trim()) { setErr("Please add your name and a message."); return; }
            if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setErr("Please enter a valid email address."); return; }
            setErr(""); setSent(true); }}>
          <h2 className="font-serif text-2xl text-cream">Send us a message</h2>
          {sent ? (
            <div className="mt-6 rounded-2xl border border-sage/40 bg-emerald2/20 p-6">
              <p className="font-semibold text-cream">Your message is ready in the demo.</p>
              <p className="mt-2 text-sm text-muted2 leading-relaxed">This demonstration does not send email. To reach Mr Cannabis for real, open WhatsApp with your message pre-filled below and press Send yourself:</p>
              <a href={wa} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-5`}><Send className="h-4 w-4" />Open WhatsApp with this message</a>
              <button type="button" className="ml-3 text-sm text-sage underline" onClick={() => setSent(false)}>Edit message</button>
            </div>
          ) : (<>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div><label className={labelCls} htmlFor="c-name">Your name *</label><input id="c-name" className={inputCls} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className={labelCls} htmlFor="c-email">Email</label><input id="c-email" className={inputCls} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.co.za" /></div>
            </div>
            <div className="mt-4"><label className={labelCls} htmlFor="c-subject">Subject</label><input id="c-subject" className={inputCls} value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Membership question" /></div>
            <div className="mt-4"><label className={labelCls} htmlFor="c-msg">Message *</label><textarea id="c-msg" rows={5} className={inputCls} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
            {err && <p className="mt-3 text-sm text-red-300" role="alert">{err}</p>}
            <button className={`${btnPrimary} mt-6`}>Prepare message</button>
            <p className="mt-3 text-xs text-muted2">Demo note: this form prepares a WhatsApp handoff — nothing is transmitted until you press Send in WhatsApp.</p>
          </>)}
        </form>
      </div>
    </div>
  );
}
