# Mr Cannabis — Members Club Website, Portal & Admin Dashboard

A complete **frontend-only** demonstration build for **Mr Cannabis** (Cape Town, South Africa):
public website, membership registration/login, customer portal with digital member card,
catalogue enquiry → WhatsApp handoff, and a working admin dashboard — all driven by one
shared demo data layer persisted in the browser.

> ⚠️ **Demo disclaimer:** No live sales, payments, dispatch or fulfilment are implemented.
> Catalogue enquiries are recorded locally and handed to WhatsApp pre-filled; the customer
> must press **Send** in WhatsApp. Do not treat any demo login as secure production auth.
> Commercial operations must only be enabled after the legal operating model is
> independently reviewed and approved.

## 1. Project overview

Four connected experiences:

1. **Public website** — homepage, about, membership info, menu/catalogue, FAQ, contact.
2. **Membership system** — 4-step registration (Pending Review), demo login, password-recovery demo.
3. **Customer portal** — dashboard, membership details, digital card, profile, enquiry
   builder/history, notifications, support.
4. **Admin dashboard** — overview charts, members, applications (approve → membership number +
   card), enquiries, communications, plans, reports, staff, settings/catalogue.

Admin approval and customer enquiries update the **same store**, so the portal, card and
admin views stay in sync (e.g. approve a pending member → log in as them → card shows
`MC-…`; prepare an enquiry → it appears in Admin → Enquiries with the same reference).

## 2. Technologies

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Tailwind CSS 3 (custom palette in `tailwind.config.ts`)
- Lucide React icons · Playfair Display + Inter (Google Fonts via `<link>`)
- No backend, database, auth provider, payment gateway or WhatsApp API in this phase

## 3. Installation

```bash
npm install
```

## 4. Development

```bash
npm run dev        # http://localhost:3000
```

## 5. Production build

```bash
npm run build
npm start          # serves the production build
npm run typecheck  # tsc --noEmit
```

## 6. Route structure

**Public:** `/` · `/about` · `/membership` · `/membership/register` · `/membership/login` ·
`/membership/forgot-password` · `/menu` · `/contact` · `/faq` · `/privacy` · `/terms`

**Portal (login required):** `/portal` · `/portal/membership` · `/portal/card` ·
`/portal/enquiry` · `/portal/history` · `/portal/profile` · `/portal/notifications` · `/portal/support`

**Admin (admin login required):** `/admin` · `/admin/login` · `/admin/members` ·
`/admin/members/[id]` · `/admin/applications` · `/admin/enquiries` · `/admin/communications` ·
`/admin/plans` · `/admin/reports` · `/admin/staff` · `/admin/settings`

## 7. Demo login credentials

| Role | Email / username | Password |
|---|---|---|
| Approved member | `thandi.mokoena@demo.co.za` (username `thandi_m`) | `Demo1234!` |
| Pending member | `sipho.dlamini@demo.co.za` | `Demo1234!` |
| Administrator | `admin@mrcannabis.co.za` | `Admin1234!` |

All seeded demo members use password `Demo1234!`. These are fictional demo credentials —
never reuse real passwords. The login pages also offer tap-to-fill demo credential shortcuts.

## 8. Demo data architecture

- `src/lib/data.ts` — seed catalogue (the 12 flyer listings, exactly as supplied), 22 fictional
  members (Approved/Pending/Under Review/Rejected/Suspended), 12 enquiries, plans, staff,
  notifications, communications, FAQs.
- `src/lib/types.ts` — strict domain types (`Member`, `Enquiry`, `Plan`, `CatalogueItem`, …).
- `src/lib/store.tsx` — `DemoProvider`: the single shared store + actions (login, approve,
  status changes, profile updates, enquiry creation, reset).
- `src/lib/services.ts` — mock service interfaces (`memberService`, `applicationService`,
  `enquiryService`, `notificationService`, `adminService`, `settingsService`) to swap for real
  API clients later without touching components.
- `src/lib/utils.ts` — formatting (ZAR), date helpers, validation, WhatsApp message + URL builders.

## 9. LocalStorage behaviour

State persists under the key **`mr-cannabis-db-v1`** in your browser. Refresh-safe.
**Admin → Settings → Reset demo data** restores the seed (and logs you out).
Row note: demo passwords are stored in LocalStorage for this simulation only (fictional
values) — a production build must use server-side authentication and never store passwords client-side.

## 10. WhatsApp click-to-chat behaviour

Enquiries generate a reference (`MC-ENQ-2026-…`) and a message containing name, membership
number, Member ID, phone, date, selected listings and the customer's note. The link is:

```
https://wa.me/<international>?text=<URL-encoded message>
```

The message is opened in WhatsApp — **the customer presses Send**. The site never claims
delivery. Pages that prepare WhatsApps state this explicitly and offer **Copy message**.

## 11. Change the WhatsApp number

Admin → Settings (persisted), or defaults in `src/lib/data.ts` (`CONFIG`) and
`src/lib/store.tsx` seed (`settings.whatsappIntl`). South Africa international format here:
`27692803838` (display: `069 280 3838`).

## 12. Update the catalogue

Admin → Settings → **Catalogue settings** (edit name/price/category/composition/extras per
listing — applies to the public menu immediately), or edit `CATALOGUE` in `src/lib/data.ts`
and reset demo data. The December flyer promotion is **disabled by default**
(`settings.promotionEnabled`); enable only when the owner confirms dates.

## 13. Logo & colours

- Wordmark: `src/components/Logo.tsx` (favicon is an inline SVG in `src/app/layout.tsx`).
- Palette (forest `#101A13`, charcoal `#111411`, emerald `#315D3C`, sage `#A5CE8B`,
  cream `#F4F5EF`, muted `#858D84`): `tailwind.config.ts` + `src/app/globals.css`.
- Fonts: Playfair Display (headings) + Inter (body) in `src/app/layout.tsx`.

## 14. Membership plans

Admin → Membership Plans: create/edit/enable plans with benefits and a display price.
No fee is committed anywhere — defaults read “To be confirmed”. Minimum registration age is
configurable in Admin → Settings.

## 15. Connect a backend later

Replace the mock implementations in `src/lib/services.ts` / actions in `src/lib/store.tsx`
with real API calls, keeping component props stable. Suggested production additions:
server sessions/OIDC auth, a relational database (members, applications, enquiries,
notifications), file storage for avatars, email/WhatsApp Business API only after legal review,
and role-based admin authorisation enforced server-side.

## 16. Simulated / demo-only features

Demo login & password reset · LocalStorage persistence · seeded members/enquiries ·
membership-number generation on approval · digital card + decorative QR placeholder ·
WhatsApp pre-fill (no sending) · charts computed from demo data · print stylesheet for the card.

## 17. Intentionally NOT implemented

Checkout/payments · order fulfilment/dispatch · live inventory · real authentication ·
real email/SMS/WhatsApp sending · staff permissions · any claim of licences, certifications,
store address, trading hours or confirmed fees/benefits (none were supplied; placeholders are
labelled editable in Admin → Settings).

---

**Brand:** Mr Cannabis · Mr Cannabis Members Club · Cape Town, South Africa · WhatsApp 069 280 3838
