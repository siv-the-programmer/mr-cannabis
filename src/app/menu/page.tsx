"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHead, Modal, btnPrimary, btnGhost, Empty } from "@/components/ui";
import { useDemo } from "@/lib/store";
import { catalogueImage } from "@/lib/data";
import { fmtR, buildWhatsAppMessage, waLink, fmtDateTime } from "@/lib/utils";
import { Search, Plus, Minus, MessageCircle, Copy, Check, ShoppingBag } from "lucide-react";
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
  const count = basketItems.reduce((s, i) => s + i.qty, 0);
  const add = (id: string, d = 1) => setBasket(b => ({ ...b, [id]: Math.max(0, (b[id] || 0) + d) }));

  const prepare = () => {
    if (!currentMember) return;
    const enq = createEnquiry(basketItems.map(({ name, price, qty }) => ({ name, price, qty })), note);
    const message = buildWhatsAppMessage({ name: enq.customerName, membershipNumber: enq.membershipNumber, memberId: enq.memberId, phone: enq.phone, ref: enq.ref, date: fmtDateTime(enq.date), items: enq.items, note });
    setPrepared({ ref: enq.ref, message });
    setShowBasket(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-40 sm:px-6 lg:py-14">
      <PageHead eyebrow="Menu & catalogue" title="The menu" sub="Listings exactly as advertised on the Mr Cannabis flyer. Tap Add to build your enquiry — we prepare one WhatsApp message with your membership details already filled in. No payment is taken here." />
      {db.settings.promotionEnabled && <p className="mt-5 max-w-2xl rounded-lg border border-brass/40 bg-brass/10 px-4 py-2.5 text-sm text-ink">{db.settings.promotionText}</p>}

      {/* Search + filters — one-thumb rail on mobile */}
      <div className="mt-7 space-y-3">
        <label className="relative block max-w-xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" />
          <span className="sr-only">Search catalogue</span>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search combos & strains…" className="min-h-[50px] w-full rounded-lg border border-line bg-white py-3 pl-11 pr-4 text-base text-ink placeholder:text-muted focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25" />
        </label>
        <div className="flex items-center gap-2">
          <div className="no-scrollbar -mx-4 flex flex-1 gap-2 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`inline-flex min-h-[44px] shrink-0 items-center rounded-lg px-4 text-sm font-medium transition ${cat === c ? "bg-ink text-white" : "border border-line bg-white text-ink hover:bg-black/[0.04]"}`}>{c}</button>
            ))}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort catalogue" className="min-h-[44px] shrink-0 rounded-lg border border-line bg-white px-3 text-sm text-ink">
            <option value="featured">Featured</option><option value="low">Price ↑</option><option value="high">Price ↓</option><option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      {items.length === 0 ? <div className="mt-10"><Empty title="No listings match your search" body={`Nothing matches “${query}”. Try a different search or category.`} /></div> : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {items.map(c => {
            const qty = basket[c.id] || 0;
            return (
              <article key={c.id} className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-soft">
                <button onClick={() => setDetail(c)} className="relative block text-left" aria-label={`View ${c.name} details`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={catalogueImage(c)} alt={`${c.name} — cannabis flower`} loading="lazy" className="h-48 w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-md bg-white/92 px-2 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm">{c.category}</span>
                  {c.badge && <span className="absolute right-3 top-3 rounded-md bg-ink px-2 py-1 text-[11px] font-semibold text-white">{c.badge}</span>}
                  {qty > 0 && <span className="absolute bottom-3 right-3 rounded-md bg-brass px-2 py-1 text-[11px] font-bold text-white">×{qty} in enquiry</span>}
                </button>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-[18px] leading-tight font-semibold tracking-tight text-ink">{c.name}</h2>
                    <span className="shrink-0 text-[16px] font-semibold text-ink">{fmtR(c.price)}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-[13.5px] leading-relaxed text-muted">{c.composition.map(x => <li key={x}>• {x}</li>)}</ul>
                  <p className="mt-1.5 text-[12.5px] text-muted">Includes: {c.extras.join(" · ")}</p>
                  <div className="mt-auto flex items-stretch gap-2 pt-4">
                    <button onClick={() => setDetail(c)} className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-lg border border-line bg-white px-3 text-sm font-semibold text-ink hover:bg-black/[0.04]">Details</button>
                    {qty === 0 ? (
                      <button onClick={() => add(c.id)} className="inline-flex min-h-[48px] flex-[1.35] items-center justify-center gap-1.5 rounded-lg bg-ink px-3 text-sm font-semibold text-white transition hover:bg-ink/85 active:scale-[.99]"><Plus className="h-4 w-4" />Add to enquiry</button>
                    ) : (
                      <span className="inline-flex min-h-[48px] flex-[1.35] items-center justify-between rounded-lg border border-line bg-paper px-1.5">
                        <button aria-label={`Remove one ${c.name}`} onClick={() => add(c.id, -1)} className="grid h-10 w-10 place-items-center rounded-md bg-white text-ink shadow-soft"><Minus className="h-4 w-4" /></button>
                        <span className="text-sm font-bold text-ink">{qty}</span>
                        <button aria-label={`Add another ${c.name}`} onClick={() => add(c.id)} className="grid h-10 w-10 place-items-center rounded-md bg-ink text-white"><Plus className="h-4 w-4" /></button>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted">Free delivery was advertised on the supplied flyer — delivery terms must be confirmed with Mr Cannabis before any live launch. At delivery, the courier scans the QR on your digital member card to verify your membership.</p>

      {/* Enquiry bar — sits above the mobile tab bar */}
      {basketItems.length > 0 && (
        <div className="fixed inset-x-4 bottom-[76px] z-40 mx-auto w-auto max-w-2xl lg:bottom-6">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3 text-white shadow-card">
            <span className="inline-flex min-w-0 items-center gap-2 text-sm"><ShoppingBag className="h-4 w-4 shrink-0 text-brass2" /><span className="truncate"><strong>{count}</strong> item{count === 1 ? "" : "s"} · <span className="font-semibold">{fmtR(total)}</span></span></span>
            <button onClick={() => setShowBasket(true)} className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg bg-white px-4 text-sm font-semibold text-ink hover:bg-white/90">Review enquiry</button>
          </div>
        </div>
      )}

      <Modal open={showBasket} onClose={() => setShowBasket(false)} title="Your enquiry">
        {currentMember ? <>
          <p className="text-sm leading-relaxed text-muted">Prepared for <strong className="text-ink">{currentMember.firstName} {currentMember.lastName}</strong> · Membership: <span className="font-medium text-ink">{currentMember.membershipNumber ?? "Pending approval"}</span> · Member ID: <span className="font-medium text-ink">{currentMember.memberId ?? "Pending"}</span></p>
          <ul className="mt-5 space-y-2.5">{basketItems.map(i => (
            <li key={i.id} className="flex items-center justify-between gap-3 rounded-lg border border-line px-3.5 py-3">
              <span className="text-sm text-ink">{i.name}<span className="block text-xs text-muted">{fmtR(i.price)} each</span></span>
              <span className="flex items-center gap-2">
                <button aria-label={`Decrease ${i.name}`} onClick={() => add(i.id, -1)} className="grid h-10 w-10 place-items-center rounded-lg border border-line hover:bg-black/[0.04]"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center text-sm font-semibold text-ink">{i.qty}</span>
                <button aria-label={`Increase ${i.name}`} onClick={() => add(i.id)} className="grid h-10 w-10 place-items-center rounded-lg border border-line hover:bg-black/[0.04]"><Plus className="h-4 w-4" /></button>
              </span>
            </li>))}</ul>
          <p className="mt-4 flex justify-between font-semibold text-ink">Advertised total <span>{fmtR(total)}</span></p>
          <div className="mt-4"><label htmlFor="enq-note" className="mb-1.5 block text-[13px] font-medium text-ink">Additional message <span className="text-muted">(optional)</span></label>
            <textarea id="enq-note" rows={3} value={note} onChange={e => setNote(e.target.value)} className="w-full rounded-lg border border-line bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25" placeholder="Anything we should know about this enquiry?" /></div>
          <button onClick={prepare} disabled={basketItems.length === 0} className={`${btnPrimary} mt-5 w-full`}>Prepare enquiry &amp; get WhatsApp message</button>
          <p className="mt-3 text-xs leading-relaxed text-muted">Recorded in your portal with a unique reference first. Opening WhatsApp does not send anything — you press Send yourself. At delivery, have your member card QR ready for the courier to scan.</p>
        </> : <div>
          <p className="text-sm leading-relaxed text-muted">Log in so your name, membership number and Member ID are added automatically — no typing needed. New here? Register first; enquiries are available once your account exists (membership numbers are issued on approval).</p>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row"><Link href="/membership/login" className={`${btnPrimary} w-full`}>Log in</Link><Link href="/membership/register" className={`${btnGhost} w-full`}>Register</Link></div>
        </div>}
      </Modal>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name || ""}>
        {detail && <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={catalogueImage(detail)} alt={`${detail.name} — cannabis flower`} className="h-52 w-full rounded-lg object-cover" />
          <div className="mt-4 flex items-center justify-between gap-3"><span className="rounded-md border border-line bg-paper px-2 py-1 text-xs font-medium text-ink">{detail.category}</span><span className="text-lg font-semibold text-ink">{fmtR(detail.price)}</span></div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{detail.description}</p>
          <h3 className="mt-5 text-sm font-semibold text-ink">Listed composition</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted">{detail.composition.map(x => <li key={x}>• {x}</li>)}</ul>
          <h3 className="mt-4 text-sm font-semibold text-ink">Listed extras</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted">{detail.extras.map(x => <li key={x}>• {x}</li>)}</ul>
          <button onClick={() => { add(detail.id); setDetail(null); }} className={`${btnPrimary} mt-6 w-full sm:w-auto`}><Plus className="h-4 w-4" />Add to enquiry</button>
        </div>}
      </Modal>

      <Modal open={!!prepared} onClose={() => { setPrepared(null); setBasket({}); setNote(""); }} title="Enquiry prepared — one step left">
        {prepared && <div>
          <div className="rounded-lg border border-brass/40 bg-brass/10 p-4 text-sm leading-relaxed text-ink">
            <p><strong>Reference {prepared.ref} is recorded.</strong> Now open WhatsApp below and press <strong>Send</strong> yourself. Opening WhatsApp does not submit the enquiry by itself, and delivery is confirmed when our courier scans your member QR at handover.</p>
          </div>
          <pre className="mt-4 whitespace-pre-wrap rounded-lg border border-line bg-paper p-4 text-sm leading-relaxed text-ink/90">{prepared.message}</pre>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a href={waLink(db.settings.whatsappIntl, prepared.message)} target="_blank" rel="noreferrer" className={`${btnPrimary} w-full sm:w-auto`}><MessageCircle className="h-4 w-4" />Open WhatsApp ({db.settings.whatsappDisplay})</a>
            <button className={`${btnGhost} w-full sm:w-auto`} onClick={async () => { try { await navigator.clipboard.writeText(prepared.message); setCopied(true); } catch { setCopied(false); } }}>{copied ? <Check className="h-4 w-4 text-brass" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy message"}</button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">WhatsApp unavailable? Copy the message and paste it in manually — your reference stays the same. When your delivery is out, your portal will show a QR for the courier to scan at handover.</p>
          <Link href="/portal/history" className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-brass">View in my enquiry history →</Link>
        </div>}
      </Modal>
    </div>
  );
}
