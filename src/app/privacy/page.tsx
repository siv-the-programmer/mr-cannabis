import { PageHead, cardCls } from "@/components/ui";
export default function PrivacyPage() {
  return <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
    <PageHead eyebrow="Legal" title="Privacy Policy" sub="How Mr Cannabis handles your information when you use this website and member portal." />
    <div className={`${cardCls} mt-8 space-y-4 p-6 text-sm leading-relaxed text-muted sm:p-7`}>
      <p><strong className="text-ink">Where your data is stored.</strong> This website runs without a central server database: your account, enquiries and settings are stored in this browser on this device (LocalStorage). Clearing your browser data removes them. Members should keep a note of their membership number and enquiry references.</p>
      <p><strong className="text-ink">What we collect.</strong> The registration details you enter (name, contact details, date of birth, city), your membership status and card details, and the enquiries you prepare. You can edit your profile in the portal at any time.</p>
      <p><strong className="text-ink">WhatsApp.</strong> When you choose to open WhatsApp, a pre-filled message is created in your browser and handed to WhatsApp. You press Send yourself; this website does not send or confirm delivery of any WhatsApp message.</p>
      <p><strong className="text-ink">Delivery verification.</strong> When a courier delivers your enquiry, they scan the QR code on your digital member card in the admin portal to confirm your identity for that delivery. The delivery record includes the time, the staff member who verified it, and the GPS position captured on the courier&apos;s device at handover. You can view your delivery record, including its GPS location, in Enquiry History.</p>
      <p><strong className="text-ink">Your rights.</strong> You may request access to, correction of, or deletion of your personal information at any time. Contact Mr Cannabis on WhatsApp 069 280 3838 or via the Contact page. This notice will be updated as the club&apos;s operations grow.</p>
      <p><strong className="text-ink">Contact.</strong> Mr Cannabis, Cape Town — WhatsApp 069 280 3838.</p>
    </div></div>;
}
