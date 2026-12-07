import { PageHead, cardCls } from "@/components/ui";
export default function TermsPage() {
  return <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <PageHead eyebrow="Legal" title="Terms & Conditions" sub="Demonstration membership terms for the Mr Cannabis frontend build." />
    <div className={`${cardCls} mt-10 space-y-4 p-7 text-sm leading-relaxed text-muted2`}>
      <p><strong className="text-cream">Demonstration only.</strong> This website does not sell products, process payments, dispatch goods or fulfil orders. Catalogue listings and prices are reproduced from the supplied flyer for demonstration and must be confirmed by the business before any live use.</p>
      <p><strong className="text-cream">Membership.</strong> Registration creates an application in Pending Review. Membership numbers, Member IDs and digital cards are issued only on approval in the demo-admin. A membership card is a demonstration credential — it is not a legal permit or authorisation to purchase cannabis, and creating an account does not authorise any purchase.</p>
      <p><strong className="text-cream">Eligibility.</strong> Age and eligibility rules shown in the demo are configurable placeholders. The business must independently review and approve its legal operating model before any commercial activity is enabled.</p>
      <p><strong className="text-cream">Enquiries.</strong> Preparing an enquiry records it locally and opens WhatsApp with a pre-filled message. Sending is your action in WhatsApp; the business confirms receipt only through that channel.</p>
      <p><strong className="text-cream">Accounts.</strong> Demo credentials are fictional. Do not reuse real passwords. The business may be required to replace this text with reviewed terms before launch.</p>
    </div></div>;
}
