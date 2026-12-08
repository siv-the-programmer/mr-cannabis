# Mr Cannabis — Members Club Website, Portal & Admin Dashboard

A **mobile-first webapp** for **Mr Cannabis** (Cape Town, South Africa): public website,
membership registration/login, customer portal with a digital member card (real scannable QR),
catalogue enquiry → WhatsApp handoff, QR-verified deliveries, and a full admin dashboard.

> **How this build works:** there is **no backend** in this phase — no server database, auth
> provider, payment gateway or WhatsApp API. Everything runs in the browser: accounts, enquiries,
> catalogue edits, settings and delivery records persist in `localStorage` on the device and the
> public site, portal and admin all read/write the **same shared store**, so admin changes
> (plan, catalogue, prices, member approvals) apply everywhere immediately.
> Enquiries are handed to WhatsApp pre-filled — the member presses **Send** themselves.
> Commercial operations must only be enabled after the legal operating model is reviewed.

## 1. What members and staff can do

1. **Public website** — home, about, the single **Membership Plan**, menu/catalogue, FAQ, contact.
2. **Membership** — registration (application starts *Pending Review*), member login.
3. **Member portal** — dashboard, membership details, **digital member card with scannable QR**,
   enquiry builder/history with delivery QR + completed-delivery record (time + GPS),
   profile, notifications, support.
4. **Admin dashboard** — overview, members, applications (approve → membership number + card),
   enquiries (dispatch → *Out for delivery*), **Deliveries QR scanner** (camera or manual code,
   GPS capture, confirm → *Delivered* everywhere), communications, the single Membership Plan,
   reports, staff, settings/catalogue.

## 2. Technologies

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS 3 · Lucide icons · `qrcode` (real scannable QR generation) · BarcodeDetector API for scanning (with manual-code fallback)
- Fonts: **Inter Tight** (display), **Inter** (body), **IBM Plex Mono** (numbers/codes)
- Photography: local files in `public/images/` (Pexels, free to use — credits below)

## 3. Design system (mobile-first, Cloudscape-style)

Light, professional, enterprise-clean — deliberately **not** green/playful:

- **Palette:** paper `#F6F5F0` background · ink `#141412` text/buttons · white surfaces ·
  hairline borders `#E3E0D4` · warm grey text · brass `#8A6D3B` sparingly for accents/labels.
  The member card is the one dark artefact: matte black with photo texture and brass foil details.
- **Type:** tight Inter Tight headings, 15–16px body (16px inputs prevent iOS zoom), mono micro-labels.
- **Shape:** 8–12px radii, 1px borders, soft shadows only. No gradient blobs or pill-button clutter.
- **Mobile webapp:** sticky slim header, **bottom tab bar** (Home · Menu · Join/My Card · Portal),
  44px+ touch targets, bottom-sheet modals, enquiry bar above the tab bar, safe-area padding.
  Portal and Admin have their own mobile navigation.

## 4. Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
npm run typecheck  # tsc --noEmit
```

## 5. Seeded accounts (this frontend-only build)

| Role | Email / username | Password |
|---|---|---|
| Approved member | `thandi.mokoena@demo.co.za` (username `thandi_m`) | `Demo1234!` |
| Pending member | `sipho.dlamini@demo.co.za` | `Demo1234!` |
| Administrator | `admin@mrcannabis.co.za` | `Admin1234!` |

Login pages offer tap-to-fill shortcuts for these accounts. One seeded enquiry
(`MC-ENQ-2026-2004`, Mzansi Safari Combo) is already **Out for delivery** so the QR
handover can be tried immediately: log in as Thandi to see a member card, or as admin
go to **Deliveries** and type a code from any member card / delivery QR.

## 6. Routes

**Public:** `/` · `/about` · `/membership` · `/membership/register` · `/membership/login` ·
`/membership/forgot-password` · `/menu` · `/contact` · `/faq` · `/privacy` · `/terms`

**Portal:** `/portal` · `/portal/membership` · `/portal/card` · `/portal/enquiry` ·
`/portal/history` · `/portal/profile` · `/portal/notifications` · `/portal/support`

**Admin:** `/admin` · `/admin/login` · `/admin/members` · `/admin/members/[id]` ·
`/admin/applications` · `/admin/enquiries` · **`/admin/deliveries`** ·
`/admin/communications` · `/admin/plans` (the single Membership Plan) ·
`/admin/reports` · `/admin/staff` · `/admin/settings`

## 7. Delivery verification (QR + GPS) — how it works

1. Admin opens an enquiry → **Mark out for delivery**. The member is notified:
   “have your phone ready”.
2. In the portal, that enquiry (Enquiry History) and the member card now show a QR.
   Member opens it on their phone at the door.
3. Admin → **Deliveries**: scan with the camera (rear camera, BarcodeDetector) **or**
   type the code shown under the QR. Both the **member card QR**
   (`MRCAN:MEMBER:<memberId>:<membershipNo>:<check>`) and the per-enquiry
   **delivery QR** (`MRCAN:DELIVERY:<ref>:<memberId>:<check>`) are accepted; a checksum
   rejects foreign/tampered codes.
4. The scanner shows the member, lists their open enquiries to pick from, and captures
   **GPS** (high-accuracy, with accuracy radius). GPS may be overridden with an explicit
   “complete without GPS” acknowledgement, which is recorded as such.
5. **Confirm delivery complete** → enquiry becomes *Delivered*, the member is notified,
   and their Enquiry History shows the completed record: date/time, verified-by (scan
   method + staff name), GPS coordinates (± accuracy, link to map) or the no-GPS note.

Payloads live in `src/lib/qr.ts` (checksum is a demo-grade integrity check — production
must verify a server-signed, expiring token). GPS is only requested when a scan happens
in Admin; it is never requested from members.

## 8. Data & editing (all real, frontend-only)

- Single store: `src/lib/store.tsx` (`DemoProvider` name aside, it is the app store) +
  seed data in `src/lib/data.ts`, persisted under `mr-cannabis-db-v1`.
- **Membership Plan:** exactly one plan (`id: "club"`, name fixed). Edit its display price,
  description, benefits and enabled state in **Admin → Membership Plan** — the public
  Membership page and every member&apos;s portal update instantly. Legacy multi-plan browser
  data is migrated to the single plan automatically on load.
- **Catalogue:** Admin → Settings → Catalogue (name/price/category/composition/extras) applies
  to the public menu immediately. Each listing has a local photo (`catalogueImage` in
  `src/lib/data.ts`, fallback by listing id for older saved data).
- **WhatsApp number:** Admin → Settings, defaults in `src/lib/data.ts` (`CONFIG`).
  Enquiries build a `wa.me` link with membership details + reference; the member presses Send.
- **Reset:** Admin → Settings → Reset site data restores defaults and clears the session.

## 9. Photo credits

Local photos in `public/images/` via Pexels (free to use): bud against black
(34246669), hands preparing a roll (6321773), frosty/macro buds (33856592, 35483699,
33856589, 34246665, 34246667), plant in flower (38905043, 33856590), buds + joint
(6619578), table preparation (8140235), bud in sunlight (5810654). Owner may replace
any image in `public/images/` and update the path in `src/lib/data.ts`.

## 10. Connecting a backend later

Replace `src/lib/services.ts` / store actions with real API calls, keeping component
props stable. Production needs: server-side auth/sessions and role checks, a relational
database, server-signed expiring delivery tokens verified on the server, GPS recorded
server-side with consent/retention rules, file storage, and email/WhatsApp Business
API only after legal review.

---

**Brand:** Mr Cannabis · Mr Cannabis Members Club · Cape Town, South Africa · WhatsApp 069 280 3838
