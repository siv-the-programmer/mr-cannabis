"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { cardCls, btnPrimary, btnGhost, inputCls, labelCls, Field, Toast, Modal } from "@/components/ui";
import type { CatalogueItem } from "@/lib/types";
import { Leaf, RotateCcw, Pencil } from "lucide-react";
import Logo from "@/components/Logo";

export default function AdminSettings() {
  const { db, setDB, resetDemo } = useDemo();
  const s = db.settings;
  const [f, setF] = useState({ ...s });
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [editingCat, setEditingCat] = useState<CatalogueItem | null>(null);
  const [cat, setCat] = useState({ name: "", price: 0, composition: "", extras: "", category: "" });
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3400); };
  const save = (e: React.FormEvent) => { e.preventDefault(); setDB(d => { d.settings = { businessName: f.businessName.trim() || "Mr Cannabis", whatsappDisplay: f.whatsappDisplay.trim(), whatsappIntl: f.whatsappIntl.replace(/\D/g, ""), contactEmail: f.contactEmail.trim(), announcement: f.announcement, announcementEnabled: f.announcementEnabled, footerText: f.footerText, minimumAge: Number(f.minimumAge) || 18, promotionEnabled: f.promotionEnabled, promotionText: f.promotionText }; return d; }); flash("Settings saved — navigation, footer, menu and WhatsApp links updated."); };
  const openCat = (c: CatalogueItem) => { setEditingCat(c); setCat({ name: c.name, price: c.price, composition: c.composition.join("\n"), extras: c.extras.join("\n"), category: c.category }); };
  const saveCat = (e: React.FormEvent) => { e.preventDefault(); if (!editingCat) return;
    setDB(d => { const c = d.catalogue.find(x => x.id === editingCat.id); if (c) Object.assign(c, { name: cat.name.trim(), price: Number(cat.price), category: cat.category, composition: cat.composition.split("\n").map(x => x.trim()).filter(Boolean), extras: cat.extras.split("\n").map(x => x.trim()).filter(Boolean) }); return d; });
    setEditingCat(null); flash("Catalogue listing updated on the public menu."); };
  const chk = "h-4 w-4 accent-[#A5CE8B]";
  return (
    <div className="space-y-6">
      <div><h2 className="font-serif text-3xl text-cream">Business Settings</h2><p className="mt-1 text-sm text-muted2">All demo settings persist in LocalStorage and apply across the site immediately.</p></div>
      <form onSubmit={save} className={cardCls + " p-6"}>
        <h3 className="font-serif text-xl text-cream">Brand & contact</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Business name"><input className={inputCls} value={f.businessName} onChange={e => setF({ ...f, businessName: e.target.value })} /></Field>
          <Field label="Contact email (placeholder — editable)"><input className={inputCls} value={f.contactEmail} onChange={e => setF({ ...f, contactEmail: e.target.value })} /></Field>
          <Field label="WhatsApp display number"><input className={inputCls} value={f.whatsappDisplay} onChange={e => setF({ ...f, whatsappDisplay: e.target.value })} /></Field>
          <Field label="WhatsApp international format (digits only)"><input className={inputCls} value={f.whatsappIntl} onChange={e => setF({ ...f, whatsappIntl: e.target.value })} placeholder="27692803838" /></Field>
        </div>
        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-line p-4"><Logo compact /><p className="text-xs text-muted2">Wordmark preview — brand colours live in Brand & colours (see README: tailwind.config.ts + globals.css).</p></div>
        <h3 className="mt-8 font-serif text-xl text-cream">Website content</h3>
        <div className="mt-4 space-y-4">
          <Field label="Announcement bar text"><input className={inputCls} value={f.announcement} onChange={e => setF({ ...f, announcement: e.target.value })} /></Field>
          <label className="flex items-center gap-2 text-sm text-cream"><input type="checkbox" className={chk} checked={f.announcementEnabled} onChange={e => setF({ ...f, announcementEnabled: e.target.checked })} />Show announcement bar</label>
          <Field label="Footer brand description"><textarea rows={2} className={inputCls} value={f.footerText} onChange={e => setF({ ...f, footerText: e.target.value })} /></Field>
          <Field label="Minimum registration age (configurable eligibility)"><input type="number" min={0} max={25} className={inputCls} value={f.minimumAge} onChange={e => setF({ ...f, minimumAge: Number(e.target.value) })} /></Field>
        </div>
        <h3 className="mt-8 font-serif text-xl text-cream">Flyer promotion</h3>
        <p className="mt-2 text-sm text-muted2 leading-relaxed">The supplied flyer advertises a 1–31 December special with no year. It stays <strong className="text-cream">disabled by default</strong>; enable only when the owner confirms the dates.</p>
        <div className="mt-4 space-y-3">
          <label className="flex items-center gap-2 text-sm text-cream"><input type="checkbox" className={chk} checked={f.promotionEnabled} onChange={e => setF({ ...f, promotionEnabled: e.target.checked })} />Show promotion banner on the Menu page</label>
          <Field label="Promotion text"><input className={inputCls} value={f.promotionText} onChange={e => setF({ ...f, promotionText: e.target.value })} /></Field>
        </div>
        <button type="submit" className={`${btnPrimary} mt-7`}>Save settings</button>
      </form>

      <section className={cardCls + " p-6"}>
        <h3 className="font-serif text-xl text-cream inline-flex items-center gap-2"><Leaf className="h-5 w-5 text-sage" />Catalogue settings</h3>
        <p className="mt-2 text-sm text-muted2">Edit demo catalogue information (names, prices, composition, extras). Preserve flyer accuracy — the owner confirms any spelling before live launch.</p>
        <div className="mt-5 space-y-2.5">{db.catalogue.map(c => (
          <div key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line px-4 py-3 text-sm">
            <span><span className="font-medium text-cream">{c.name}</span><span className="block text-xs text-muted2">{c.category} · R{c.price.toLocaleString("en-ZA")} · {c.composition.join(" · ")}</span></span>
            <button onClick={() => openCat(c)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs hover:bg-white/5"><Pencil className="h-3.5 w-3.5" />Edit</button>
          </div>))}</div>
      </section>

      <section className={cardCls + " border-red-900/60 p-6"}>
        <h3 className="font-serif text-xl text-red-200">Demo data</h3>
        <p className="mt-2 text-sm text-muted2">Reset restores the seeded demo members, enquiries, plans and settings in this browser. Your current session is cleared.</p>
        <button onClick={() => setConfirmReset(true)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-800 px-5 py-2.5 text-sm font-semibold text-red-200 hover:bg-red-950/50"><RotateCcw className="h-4 w-4" />Reset demo data</button>
      </section>

      <Modal open={!!editingCat} onClose={() => setEditingCat(null)} title={`Edit — ${editingCat?.name}`}>
        <form onSubmit={saveCat} className="space-y-4">
          <div><label className={labelCls} htmlFor="cat-name">Name *</label><input id="cat-name" className={inputCls} value={cat.name} onChange={e => setCat({ ...cat, name: e.target.value })} required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className={labelCls} htmlFor="cat-price">Price (ZAR) *</label><input id="cat-price" type="number" min={0} className={inputCls} value={cat.price} onChange={e => setCat({ ...cat, price: Number(e.target.value) })} required /></div>
            <div><label className={labelCls} htmlFor="cat-cat">Category</label><input id="cat-cat" className={inputCls} value={cat.category} onChange={e => setCat({ ...cat, category: e.target.value })} /></div>
          </div>
          <div><label className={labelCls} htmlFor="cat-comp">Composition (one per line)</label><textarea id="cat-comp" rows={5} className={inputCls} value={cat.composition} onChange={e => setCat({ ...cat, composition: e.target.value })} /></div>
          <div><label className={labelCls} htmlFor="cat-ext">Extras (one per line)</label><textarea id="cat-ext" rows={3} className={inputCls} value={cat.extras} onChange={e => setCat({ ...cat, extras: e.target.value })} /></div>
          <button type="submit" className={btnPrimary}>Save listing</button>
        </form>
      </Modal>
      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset demo data?">
        <p className="text-sm text-muted2 leading-relaxed">This clears all demo changes in this browser (members, enquiries, settings, session) and restores the original seed data. This cannot be undone.</p>
        <div className="mt-5 flex gap-3"><button onClick={() => { resetDemo(); setConfirmReset(false); flash("Demo data reset."); window.location.href = "/admin/login"; }} className="rounded-full bg-red-700 px-6 py-3 text-sm font-semibold text-white hover:bg-red-600">Yes, reset demo data</button><button onClick={() => setConfirmReset(false)} className={btnGhost}>Cancel</button></div>
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
