import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms & Conditions | The Tattoo House Bundaberg Studio',
  description:
    'Review appointment-only policies, $300 AUD deposits, 48-hour rescheduling, Queensland 18+ tattoo ID laws & mobile terms at The Tattoo House.',
  path: '/terms/',
});

export default function TermsPage() {
  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="space-y-4 border-b border-white/10 pb-8">
          <h1 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white">
            Terms & Conditions
          </h1>
          <p className="text-xs text-[#9CA3AF]">
            Last updated: January 2026 &bull; {SITE.name} &bull; {SITE.address}
          </p>
        </div>

        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-6 text-sm text-[#9CA3AF] leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">1. Appointment-Only Studio Policy</h2>
            <p>
              {SITE.name} operates on a strictly appointment-only basis. We do not accommodate walk-in tattoo clients at our Bundaberg flagship or mobile tour locations. All appointments must be scheduled through our official booking portal.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">2. Booking Deposits ($300 AUD)</h2>
            <p>
              A mandatory non-refundable booking deposit of <strong className="text-white">${SITE.bookingDeposit} AUD</strong> is required to secure your appointment time slot. This deposit is credited directly toward the final cost of your tattoo or piercing session.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">3. Rescheduling & Cancellation Policy</h2>
            <p>
              We require at least <strong>48 hours notice</strong> for any appointment reschedules. Cancellations or no-shows forfeit the booking deposit as artist time is permanently reserved.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">4. Age Requirements & Identification</h2>
            <p>
              Under Queensland law and studio regulations, tattooing is strictly restricted to individuals 18 years of age and older. Valid government photo ID is required upon arrival for all tattooing sessions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">5. Mobile Artist Services</h2>
            <p>
              For Australia-wide mobile bookings, clients are responsible for providing a clean, well-lit, private space with access to power and running water. Travel fees and logistics are quoted prior to confirmation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white font-serif">6. Intellectual Property</h2>
            <p>
              All custom tattoo designs, illustrations, and artwork created by {SITE.name} artists remain the intellectual property of the studio and respective artists.
            </p>
          </section>
        </div>

      </div>
      <FaqSection breadcrumb="Terms & Conditions" path="/terms/" {...PAGE_FAQS['/terms/']} showDate={false} webPage={false} />
    </div>
  );
}
