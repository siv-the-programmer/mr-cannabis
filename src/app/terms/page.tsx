import { PageHead, cardCls } from "@/components/ui";
export default function TermsPage() {
  return <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
    <PageHead eyebrow="Legal" title="Terms & Conditions" sub="The Membership Plan terms that apply when you join the Mr Cannabis Members Club." />
    <div className={`${cardCls} mt-8 space-y-4 p-6 text-sm leading-relaxed text-muted sm:p-7`}>
      <p><strong className="text-ink">Membership.</strong> Registration creates an application in Pending Review. Membership numbers, Member IDs and digital cards are issued only once your application is approved. There is one Membership Plan for every member; its current wording and price display are shown on the Membership page and set by Mr Cannabis in Admin.</p>
      <p><strong className="text-ink">Your member card.</strong> Your digital card shows your membership number, Member ID and a QR code. It identifies you as a member — it is not a legal permit or authorisation to purchase cannabis, and creating an account does not by itself authorise any purchase. Always follow current South African law and the club&apos;s confirmed operating requirements.</p>
      <p><strong className="text-ink">Eligibility.</strong> Membership is limited to adults (18+) unless the club confirms otherwise. The club may request additional information before approving an application, and may decline or suspend memberships that do not meet its requirements.</p>
      <p><strong className="text-ink">Enquiries &amp; WhatsApp.</strong> Preparing an enquiry records it in your portal and opens WhatsApp with a pre-filled message containing your membership details and enquiry reference. Sending is your action in WhatsApp — press Send yourself. Availability, totals and payment arrangements are confirmed with you directly; no card payment is taken on this website.</p>
      <p><strong className="text-ink">Delivery &amp; QR verification.</strong> At delivery, please have your phone ready and open your digital member card. The courier scans your card&apos;s QR code in the admin portal to verify you before the delivery is marked complete. The completed record — including the GPS position at handover — is added to your Enquiry History.</p>
      <p><strong className="text-ink">Catalogue.</strong> Listings and prices are reproduced from the current Mr Cannabis flyer and edited by the club in Admin. If anything differs from what is confirmed with you on WhatsApp, the WhatsApp confirmation prevails.</p>
      <p><strong className="text-ink">Accounts.</strong> Keep your login details to yourself and log out on shared devices. The club may update these terms; the version on this page applies from the date shown below.</p>
      <p className="text-xs">Last updated: {new Date().getFullYear()} · Mr Cannabis Members Club, Cape Town.</p>
    </div></div>;
}
