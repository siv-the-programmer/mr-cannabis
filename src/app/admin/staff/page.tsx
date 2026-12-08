"use client";
import { useState } from "react";
import { useDemo } from "@/lib/store";
import { cardCls, btnPrimary, Modal, inputCls, labelCls, Toast } from "@/components/ui";
import type { StaffMember } from "@/lib/types";
import { Plus, Pencil } from "lucide-react";

export default function AdminStaff() {
  const { db, setDB } = useDemo();
  const [editing, setEditing] = useState<StaffMember | "new" | null>(null);
  const [f, setF] = useState({ name: "", email: "", role: "Memberships", enabled: true });
  const [toast, setToast] = useState<string | null>(null);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(null), 3200); };
  const open = (s: StaffMember | "new") => { setEditing(s); setF(s === "new" ? { name: "", email: "", role: "Memberships", enabled: true } : { name: s.name, email: s.email, role: s.role, enabled: s.enabled }); };
  const save = (e: React.FormEvent) => { e.preventDefault();
    setDB(d => { if (editing === "new") d.staff.push({ id: `staff-${Date.now()}`, ...f, name: f.name.trim(), email: f.email.trim() });
      else { const s = d.staff.find(x => x.id === (editing as StaffMember).id); if (s) Object.assign(s, f); } return d; });
    setEditing(null); flash("Staff record saved.");
  };
  const toggle = (id: string) => setDB(d => { const s = d.staff.find(x => x.id === id); if (s) s.enabled = !s.enabled; return d; });
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-display text-3xl text-ink">Staff</h2><p className="mt-1 text-sm text-muted">Staff records for the club. Login access is managed by the owner.</p></div>
        <button onClick={() => open("new")} className={btnPrimary}><Plus className="h-4 w-4" />Add staff record</button></div>
      <div className={cardCls + " overflow-x-auto"}><table className="w-full min-w-[680px] text-left text-sm">
        <thead><tr className="border-b border-line text-xs uppercase tracking-wider text-muted">{["Name", "Email", "Role", "Status", "Actions"].map(h => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{db.staff.map(s => (
          <tr key={s.id} className="border-b border-line/60 hover:bg-white/[0.03]">
            <td className="px-4 py-3.5 font-medium text-ink">{s.name}</td><td className="px-4 py-3.5 text-muted">{s.email}</td><td className="px-4 py-3.5 text-muted">{s.role}</td>
            <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${s.enabled ? "bg-[#E7EBE3] text-[#33402C]" : "bg-black/[0.05] text-muted"}`}>{s.enabled ? "Enabled" : "Disabled"}</span></td>
            <td className="px-4 py-3.5"><div className="flex gap-1.5">
              <button onClick={() => open(s)} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs hover:bg-black/[0.04]"><Pencil className="h-3.5 w-3.5" />Edit</button>
              <button onClick={() => toggle(s.id)} className="rounded-full border border-line px-3 py-1.5 text-xs hover:bg-black/[0.04]">{s.enabled ? "Disable" : "Enable"}</button>
            </div></td>
          </tr>))}</tbody>
      </table></div>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === "new" ? "Add staff record" : "Edit staff record"}>
        <form onSubmit={save} className="space-y-4">
          <div><label className={labelCls} htmlFor="st-name">Full name *</label><input id="st-name" className={inputCls} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} required /></div>
          <div><label className={labelCls} htmlFor="st-email">Email *</label><input id="st-email" type="email" className={inputCls} value={f.email} onChange={e => setF({ ...f, email: e.target.value })} required /></div>
          <div><label className={labelCls} htmlFor="st-role">Role</label>
            <select id="st-role" className={inputCls} value={f.role} onChange={e => setF({ ...f, role: e.target.value })}>{["Owner / Administrator", "Memberships", "Enquiries", "Support", "Catalogue"].map(r => <option key={r}>{r}</option>)}</select></div>
          <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" checked={f.enabled} onChange={e => setF({ ...f, enabled: e.target.checked })} className="h-4 w-4 accent-[#141412]" />Enabled</label>
          <button type="submit" className={btnPrimary}>Save staff record</button>
        </form>
      </Modal>
      <Toast msg={toast} />
    </div>
  );
}
