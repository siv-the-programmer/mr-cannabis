"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHead, Modal, btnPrimary, btnGhost, cardCls, Empty } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { fmtR, buildWhatsAppMessage, waLink, fmtDateTime } from "@/lib/utils";
import { Leaf, Search, Plus, Minus, MessageCircle, Copy, Check, X, ShoppingBag } from "lucide-react";
import type { CatalogueItem } from "@/lib/types";

export default function MenuPage() {
  const { db, currentMember, createEnquiry } = useDemo();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("featured");
  const [detail, setDetail] = useState<CatalogueItem | null>(null);
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [showBasket, setShowBasket] = useState(false);
  const [note, setNote] = useState("");
  const [prepared, setPrepared] = useState<{ ref: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const cats = ["All", ...Array.from(new Set(db.catalogue.map(c => c.category)))];
  const items = useMemo(() => {
    let list = db.catalogue.filter(c => (cat === "All" || c.category === cat) && (c.name + c.composition.join(" ")).toLowerCase().includes(query.toLowerCase()));
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [db.catalogue, cat, query, sort]);

  const basketItems = Object.entries(basket).filter(([, q]) => q > 0).map(([id, qty]) => { const c = db.catalogue.find(x => x.id === id)!; return { id, name: c.name, price: c.price, qty }; });
  const total = basketItems.reduce((s, i) => s + i.price * i.qty, 0);
  const add = (id: string, d = 1) => setBasket(b => ({ ...b, [id]: Math.max(0, (b[id] || 0) + d) }));

  const prepare = () => {
    if (!currentMember) return;
    const enq = createEnquiry(basketItems.map(({ name, price, qty }) => ({ name, price, qty })), note);
    const message = buildWhatsAppMessage({ name: enq.customerName, membershipNumber: enq.membershipNumber, memberId: enq.memberId, phone: enq.phone, ref: enq.ref, date: fmtDateTime(enq.date), items: enq.items, note });
    setPrepared({ ref: enq.ref, message });
    setShowBasket(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 pb-32">
      <PageHead eyebrow="Menu & Catalogue" title="The Mr Cannabis menu" sub="Listings exactly as advertised on the Mr Cannabis flyer — names, quantities and prices preserved. This is a demonstration catalogue: enquiries are sent via WhatsApp, and no online transaction takes place here." />
      {db.settings.promotionEnabled && <p className="mx-auto mt-6 max-w-2xl rounded-full border border-sage/40 bg-emerald2/25 px-5 py-2.5 text-center text-sm text-sage">{db.settings.promotionText}</p>}

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="relative flex-1 max-w-md"><Search className="absolute left-4 top-3.5 h-4 w-4 text-muted2" /><span className="sr-only">Search catalogue</span>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search combos & strains…" className="w-full rounded-full border border-line bg-charcoal/70 py-3 pl-11 pr-4 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none" /></label>
        <div className="flex flex-wrap gap-2">
          {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-medium ${cat === c ? "bg-sage text-forest" : "border border-line text-cream hover:bg-white/5"}`}>{c}</button>)}
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort catalogue" className="rounded-full border border-line bg-charcoal px-4 py-2 text-sm text-cream">
            <option value="featured">Sort: Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      {items.length === 0 ? <div className="mt-10"><Empty title="No listings match your search" body={`Nothing matches “${query}”. Try a different search or category.`} /></div> : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(c => (
            <article key={c.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-pine/80 hover:border-sage/50 transition">
              <div className="relative h-40 pixel-bg grid place-items-center" style={{ background: `linear-gradient(135deg, hsl(${c.hue} 38% 20%), hsl(${c.hue} 42% 10%))` }}>
                <Leaf className="h-12 w-12 text-sage/80" />
                <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-sage">{c.category}</span>
                {c.badge && <span className="absolute right-4 top-4 rounded-full bg-sage px-3 py-1 text-[11px] font-bold text-forest">{c.badge}</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3"><h2 className="font-serif text-xl text-cream">{c.name}</h2><span className="whitespace-nowrap font-bold text-sage">{fmtR(c.price)}</span></div>
                <ul className="mt-3 space-y-1 text-sm text-muted2">{c.composition.map(x => <li key={x}>• {x}</li>)}</ul>
                <p className="mt-2 text-xs text-sage/90">Includes: {c.extras.join(" · ")}</p>
                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button onClick={() => setDetail(c)} className="rounded-full border border-line px-4 py-2 text-sm font-medium text-cream hover:bg-white/5">Details</button>
                  <button onClick={() => add(c.id)} className="inline-flex items-center gap-1 rounded-full bg-emerald2 px-4 py-2 text-sm font-semibold text-cream hover:bg-moss"><Plus className="h-4 w-4" />Add to enquiry</button>
                  {basket[c.id] > 0 && <span className="text-sm text-sage font-semibold">×{basket[c.id]} in enquiry</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="mt-8 text-center text-xs text-muted2">Free delivery was advertised on the supplied flyer. Delivery terms must be confirmed with Mr Cannabis before any live launch. Catalogue wording is editable in Admin → Settings / catalogue data so the owner can confirm spelling and details.</p>

      {/* Basket bar */}
      {basketItems.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[min(94vw,720px)] -translate-x-1/2">
          <div className="flex items-center justify-between gap-3 rounded-full border border-sage/50 bg-forest px-5 py-3 shadow-card">
            <span className="inline-flex items-center gap-2 text-sm"><ShoppingBag className="h-4 w-4 text-sage" /><strong>{basketItems.reduce((s, i) => s + i.qty, 0)}</strong> item(s) · <span className="text-sage font-bold">{fmtR(total)}</span></span>
            <button onClick={() => setShowBasket(true)} className="rounded-full bg-sage px-5 py-2 text-sm font-bold text-forest hover:bg-sagelight">Review enquiry</button>
          </div>
        </div>
      )}

      <Modal open={showBasket} onClose={() => setShowBasket(false)} title="Your enquiry">
        {currentMember ? <>
          <p className="text-sm text-muted2">Prepared for <strong className="text-cream">{currentMember.firstName} {currentMember.lastName}</strong> · Membership: <span className="text-sage">{currentMember.membershipNumber ?? "Pending approval"}</span> · Member ID: <span className="text-sage">{currentMember.memberId ?? "Pending"}</span></p>
          <ul className="mt-5 space-y-3">{basketItems.map(i => (
            <li key={i.id} className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3">
              <span className="text-sm text-cream">{i.name}<span className="block text-xs text-muted2">{fmtR(i.price)} each</span></span>
              <span className="flex items-center gap-2">
                <button aria-label={`Decrease ${i.name}`} onClick={() => add(i.id, -1)} className="rounded-full border border-line p-1.5 hover:bg-white/5"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center text-sm font-semibold">{i.qty}</span>
                <button aria-label={`Increase ${i.name}`} onClick={() => add(i.id)} className="rounded-full border border-line p-1.5 hover:bg-white/5"><Plus className="h-4 w-4" /></button>
              </span>
            </li>))}</ul>
          <p className="mt-4 flex justify-between font-semibold text-cream">Advertised total <span className="text-sage">{fmtR(total)}</span></p>
          <div className="mt-4"><label htmlFor="enq-note" className="block text-xs font-semibold uppercase tracking-wider text-sage mb-1.5">Additional message (optional)</label>
            <textarea id="enq-note" rows={3} value={note} onChange={e => setNote(e.target.value)} className="w-full rounded-xl border border-line bg-charcoal/70 px-4 py-3 text-sm text-cream placeholder:text-muted2 focus:border-sage focus:outline-none" placeholder="Anything we should know about this enquiry?" /></div>
          <button onClick={prepare} disabled={basketItems.length === 0} className={`${btnPrimary} mt-5 w-full`}>Prepare enquiry & get WhatsApp message</button>
          <p className="mt-3 text-xs text-muted2">Your enquiry is recorded in the demo portal with a unique reference before WhatsApp opens. Opening WhatsApp does not send anything — you press Send yourself.</p>
        </> : <div>
          <p className="text-sm leading-relaxed text-muted2">Sign in so your name, membership number and Member ID are added automatically — no typing needed. New here? Register first; enquiries are available once your account exists (membership numbers are issued on approval).</p>
          <div className="mt-5 flex flex-wrap gap-3"><Link href="/membership/login" className={btnPrimary}>Login</Link><Link href="/membership/register" className={btnGhost}>Register</Link></div>
        </div>}
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name || ""}>
        {detail && <div>
          <div className="h-36 rounded-2xl pixel-bg grid place-items-center" style={{ background: `linear-gradient(135deg, hsl(${detail.hue} 38% 20%), hsl(${detail.hue} 42% 10%))` }}><Leaf className="h-12 w-12 text-sage/80" /></div>
          <div className="mt-5 flex justify-between"><span className="rounded-full bg-white/5 border border-line px-3 py-1 text-xs text-sage">{detail.category}</span><span className="text-xl font-bold text-sage">{fmtR(detail.price)}</span></div>
          <p className="mt-4 text-sm leading-relaxed text-muted2">{detail.description}</p>
          <h3 className="mt-5 text-sm font-semibold text-cream">Listed composition</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted2">{detail.composition.map(x => <li key={x}>• {x}</li>)}</ul>
          <h3 className="mt-4 text-sm font-semibold text-cream">Listed extras</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted2">{detail.extras.map(x => <li key={x}>• {x}</li>)}</ul>
          <button onClick={() => { add(detail.id); setDetail(null); }} className={`${btnPrimary} mt-6`}>Add to enquiry</button>
        </div>}
      </Modal>

      <Modal open={!!prepared} onClose={() => { setPrepared(null); setBasket({}); setNote(""); }} title="Enquiry prepared — one step left">
        {prepared && <div>
          <div className="rounded-2xl border border-sage/40 bg-emerald2/20 p-4 text-sm leading-relaxed text-cream">
            <p><strong>Reference {prepared.ref} is recorded.</strong> Now open WhatsApp below and press <strong>Send</strong> yourself. Opening WhatsApp does not submit the enquiry by itself, and this demo cannot confirm delivery.</p>
          </div>
          <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-line bg-charcoal p-4 text-sm leading-relaxed text-cream/90">{prepared.message}</pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={waLink(db.settings.whatsappIntl, prepared.message)} target="_blank" rel="noreferrer" className={btnPrimary}><MessageCircle className="h-4 w-4" />Open WhatsApp ({db.settings.whatsappDisplay})</a>
            <button className={btnGhost} onClick={async () => { try { await navigator.clipboard.writeText(prepared.message); setCopied(true); } catch { setCopied(false); } }}>{copied ? <Check className="h-4 w-4 text-sage" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="mt-3 text-xs text-muted2">WhatsApp unavailable? Copy the message and paste it into WhatsApp manually. Your enquiry reference stays the same.</p>
          <Link href="/portal/history" className="mt-4 inline-block text-sm font-semibold text-sage hover:underline">View in my enquiry history →</Link>
        </div>}
      </Modal>
    </div>
  );
}
