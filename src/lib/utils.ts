export const fmtR = (n: number) => "R" + n.toLocaleString("en-ZA");
export const fmtDate = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" }) : "—";
export const fmtDateTime = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString("en-ZA", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
export const initials = (f: string, l: string) => `${(f[0] || "").toUpperCase()}${(l[0] || "").toUpperCase()}`;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPhone = (v: string) => /^[+\d][\d\s-]{8,}$/.test(v.trim());
export const passwordOk = (v: string) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v);
export const ageFromDob = (dob: string) => {
  const d = new Date(dob), now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
};
export function buildWhatsAppMessage(p: {
  name: string; membershipNumber: string | null; memberId: string | null;
  phone: string; ref: string; date: string;
  items: { name: string; price: number; qty: number }[]; note: string;
}) {
  const lines = p.items.map(i => `• ${i.name} — R${i.price.toLocaleString("en-ZA")} × ${i.qty}`).join("\n");
  const total = p.items.reduce((s, i) => s + i.price * i.qty, 0);
  return `Hello Mr Cannabis,

I would like to submit an enquiry.

Name: ${p.name}
Membership Number: ${p.membershipNumber ?? "Pending approval"}
Member ID: ${p.memberId ?? "Pending approval"}
Phone: ${p.phone}
Enquiry Reference: ${p.ref}
Date: ${p.date}

Enquiry details:
${lines || "—"}
Advertised total: R${total.toLocaleString("en-ZA")}

Additional message:
${p.note || "—"}

Thank you.`;
}
export const waLink = (intl: string, message: string) => `https://wa.me/${intl.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
export const statusTone: Record<string, string> = {
  Approved: "bg-emerald-900/60 text-emerald-200 border-emerald-700/60",
  Pending: "bg-amber-900/50 text-amber-200 border-amber-700/60",
  "Under Review": "bg-sky-900/50 text-sky-200 border-sky-700/60",
  Rejected: "bg-red-900/50 text-red-200 border-red-700/60",
  Suspended: "bg-zinc-800 text-zinc-300 border-zinc-600",
  New: "bg-amber-900/50 text-amber-200 border-amber-700/60",
  Reviewing: "bg-sky-900/50 text-sky-200 border-sky-700/60",
  Responded: "bg-emerald-900/60 text-emerald-200 border-emerald-700/60",
  Closed: "bg-zinc-800 text-zinc-300 border-zinc-600",
};
