import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | The Tattoo House Bundaberg & Australia',
  description:
    'Read how The Tattoo House protects your personal and booking data under the Australian Privacy Act 1988 (Cth) across studio and mobile sessions.',
  path: '/privacy/',
});

export default function PrivacyPage() {
  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="space-y-4 border-b border-white/10 pb-8">
          <h1 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#9CA3AF]">
            Last updated: January 2026 &bull; Compliant with the Australian Privacy Act 1988 (Cth)
          </p>
        </div>

        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-6 text-sm text-[#9CA3AF] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">1. Overview</h2>
            <p>
              {SITE.name} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), located at {SITE.address}, is committed to protecting your personal information in accordance with the Australian Privacy Principles (APPs) set out in the Privacy Act 1988 (Cth). This Privacy Policy explains how we collect, use, and safeguard information when you visit our website ({SITE.domain}) or book a tattoo and piercing appointment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">2. Information We Collect</h2>
            <p>When you submit an appointment request, contact form, or purchase a gift voucher, we collect:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Full name, email address, and mobile phone number.</li>
              <li>Booking details including preferred dates, session formats (studio vs. mobile), and anatomical placement notes.</li>
              <li>Reference images, sketches, or video files uploaded to assist with design preparation.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">3. How We Use Your Information</h2>
            <p>We use your personal data exclusively to:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li>Review tattoo and piercing briefs and coordinate appointment schedules.</li>
              <li>Send booking confirmation emails, payment instructions, and aftercare guidance.</li>
              <li>Communicate via WhatsApp or email regarding your session.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">4. Data Security & Third-Party Tools</h2>
            <p>
              Your booking data is securely stored via encrypted cloud databases and our internal admin Reply Portal. We do not sell or trade your personal information. We use trusted third-party services like Nodemailer for email dispatch and Tawk.to for live customer support.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">5. Contact & Data Access</h2>
            <p>
              If you wish to access, correct, or delete any personal information we hold about you, please contact us at <a href={`mailto:${SITE.email}`} className="text-[#F5C542] underline">{SITE.email}</a> or call {SITE.phone}.
            </p>
          </section>
        </div>

      </div>
      <FaqSection breadcrumb="Privacy Policy" path="/privacy/" {...PAGE_FAQS['/privacy/']} showDate={false} webPage={false} />
    </div>
  );
}
