import { PageHead, cardCls } from "@/components/ui";
export default function PrivacyPage() {
  return <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <PageHead eyebrow="Legal" title="Privacy Policy" sub="Demonstration privacy notice for the Mr Cannabis frontend build." />
    <div className={`${cardCls} mt-10 space-y-4 p-7 text-sm leading-relaxed text-muted2`}>
      <p><strong className="text-cream">Demo status.</strong> This first-phase website is a frontend demonstration. Account data, enquiries and settings are stored only in your browser (LocalStorage) on this device. No production database, authentication provider or payment system is connected.</p>
      <p><strong className="text-cream">What we collect in the demo.</strong> Registration details you enter, membership status managed by the demo admin, and enquiries you prepare. Demo passwords are fictional test values — never enter a real password.</p>
      <p><strong className="text-cream">WhatsApp.</strong> When you choose to open WhatsApp, a pre-filled message is created in your browser and handed to WhatsApp. You must press Send yourself; this website does not send or confirm delivery of any WhatsApp message.</p>
      <p><strong className="text-cream">Before live launch.</strong> The business must publish a POPIA-compliant privacy policy, confirm lawful basis and retention, appoint responsible parties where required, and connect proper server-side security. This placeholder must be replaced with reviewed legal text.</p>
      <p><strong className="text-cream">Contact.</strong> Mr Cannabis, Cape Town — WhatsApp 069 280 3838. Members can edit their profile in the portal at any time.</p>
    </div></div>;
}
