import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { customerWaLink } from '@/lib/whatsapp';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { getMerchantReturnPolicySchema } from '@/lib/schema';
import {
  ShieldCheck,
  Clock,
  AlertTriangle,
  Plane,
  Gift,
  RefreshCcw,
  Scale,
  Mail,
  Phone,
  MessageCircle,
  ArrowRight,
  Calendar,
} from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Refund & Cancellation Policy | The Tattoo House Bundaberg',
  description:
    'Read The Tattoo House deposit, 48-hour reschedule, cancellation, mobile travel, gift voucher & Australian Consumer Law refund policy.',
  path: '/refund-policy/',
});

export default function RefundPolicyPage() {
  const waHref = customerWaLink('Hi, I have a question regarding a reschedule or refund request.');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Refund & Cancellation Policy',
            item: `${SITE_URL}/refund-policy/`,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/refund-policy/#webpage`,
        url: `${SITE_URL}/refund-policy/`,
        name: 'Refund & Cancellation Policy | The Tattoo House',
        description:
          'How booking deposits, cancellations, 48-hour reschedules, gift vouchers, and Australia-wide mobile travel bookings work at The Tattoo House.',
        inLanguage: 'en-AU',
        isPartOf: { '@id': `${SITE_URL}/#organization` },
      },
      getMerchantReturnPolicySchema(),
    ],
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-14">
        {/* Hero & Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4 border-b border-white/[0.08] pb-12">
          <div className="text-xs text-[#9CA3AF] tracking-wider uppercase font-mono">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>{' '}
            &gt; <span className="text-[#F5C542]">REFUND POLICY</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#12141A] border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>CLEAR TERMS · AUSTRALIAN CONSUMER LAW</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            REFUND &amp; CANCELLATION POLICY
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            {SITE.name} operates strictly by appointment at {SITE.address} and via our
            Australia-wide mobile touring service. This policy explains clearly how booking
            deposits, reschedules, cancellations, gift vouchers, and mobile travel bookings are
            handled so every client knows what to expect before reserving time with our artists.
          </p>
          <p className="text-xs text-zinc-500 font-mono">
            Last updated: December 2026 &middot; Compliant with Australian Consumer Law (ACL)
          </p>
        </header>

        {/* Key Summary Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
              Standard Deposit
            </span>
            <p className="text-2xl font-black font-serif text-white">${SITE.bookingDeposit} AUD</p>
            <p className="text-xs text-[#9CA3AF]">
              Non-refundable, credited in full toward your final session total.
            </p>
          </div>
          <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
              Reschedule Notice
            </span>
            <p className="text-2xl font-black font-serif text-white">48 Hours</p>
            <p className="text-xs text-[#9CA3AF]">
              Transferable once to a new mutually agreed date when given in time.
            </p>
          </div>
          <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
              Gift Vouchers
            </span>
            <p className="text-2xl font-black font-serif text-white">3 Years</p>
            <p className="text-xs text-[#9CA3AF]">
              Transferable to eligible recipients and valid across studio or mobile visits.
            </p>
          </div>
        </section>

        {/* Full Policy Sections */}
        <div className="space-y-6">
          {/* 1. $300 AUD Deposit Policy */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                1. ${SITE.bookingDeposit} AUD Booking Deposit Policy
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                Every confirmed tattoo or dedicated piercing appointment requires a{' '}
                <strong className="text-white">${SITE.bookingDeposit} AUD booking deposit</strong>{' '}
                to secure your date and time slot on our studio calendar. Because we run an
                appointment-only model with no walk-in traffic, placing a deposit permanently
                reserves your chosen artist&apos;s undivided focus, private suite time, and
                behind-the-scenes custom drawing preparation ahead of your session.
              </p>
              <p>
                Once paid and confirmed, the ${SITE.bookingDeposit} AUD deposit is{' '}
                <strong className="text-white">non-refundable</strong> for change of mind or
                client-initiated cancellation, and is deducted in full from the final cost of your
                completed session (or final sitting for multi-session sleeves and large pieces).
                Deposits remain tied to the specific concept and artist originally booked unless
                otherwise approved in writing by the studio.
              </p>
              <p>
                If you need to adjust your date, your deposit is{' '}
                <strong className="text-white">transferable once</strong> to a new mutually agreed
                appointment date provided you notify us at least{' '}
                <strong className="text-white">48 hours before</strong> your scheduled start time.
                Requests to transfer the same booking more than once, or to place a session on
                indefinite hold without choosing a new date, may require a fresh deposit to
                re-book.
              </p>
            </div>
          </section>

          {/* 2. Cancellations & No-Shows */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                2. Cancellations, Late Arrivals &amp; No-Shows
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                When an appointment is missed or cancelled late, our artists cannot easily fill a
                dedicated custom block with another prepared client. Accordingly, your $
                {SITE.bookingDeposit} AUD booking deposit will be{' '}
                <strong className="text-white">forfeited</strong> in any of the following
                circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-zinc-300">
                <li>
                  Providing <strong className="text-white">less than 48 hours&apos; notice</strong>{' '}
                  before your scheduled session to cancel or reschedule.
                </li>
                <li>
                  Failing to attend your confirmed appointment without contacting the studio
                  (no-show).
                </li>
                <li>
                  Arriving <strong className="text-white">more than 30 minutes late</strong> without
                  prior notice and studio approval, where the remaining time is no longer sufficient
                  to complete the planned artwork safely.
                </li>
                <li>
                  Failing to present valid, unexpired{' '}
                  <strong className="text-white">18+ government-issued photographic ID</strong>{' '}
                  for any tattoo appointment (Queensland Driver&apos;s Licence, Proof of Age Card,
                  or Passport), or failing to provide required guardian identification and consent
                  documentation for eligible minor piercings.
                </li>
                <li>
                  Arriving intoxicated, impaired, or medically unfit to undergo a sterile tattoo or
                  piercing procedure, requiring the artist to stop the session for safety reasons.
                </li>
              </ul>
              <p>
                Custom artwork prepared specifically for your booking remains the intellectual
                property of {SITE.name} and the artist, whether or not the session proceeds.
              </p>
            </div>
          </section>

          {/* 3. Mobile Service Bookings */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] shrink-0">
                <Plane className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                3. Australia-Wide Mobile Service Bookings
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                For private mobile tattoo and piercing visits outside Bundaberg—including Brisbane,
                the Gold Coast, Sydney, Melbourne, and regional destinations—our team coordinates
                quoted travel logistics in advance, including flights, regional transport,
                accommodation, and portable hospital-grade sterile setup.
              </p>
              <p>
                Once travel arrangements are approved and booked on your behalf, any{' '}
                <strong className="text-white">
                  confirmed flights, accommodation, baggage, or travel fees are strictly
                  non-refundable
                </strong>{' '}
                if the appointment is cancelled or postponed by the client. If you request to move a
                mobile appointment, you remain responsible for any airline change fees, fare
                differences, or rebooking charges incurred to secure replacement travel dates.
              </p>
            </div>
          </section>

          {/* 4. Gift Vouchers */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                4. Gift Vouchers
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                Digital and physical gift vouchers purchased from {SITE.name} (available on our{' '}
                <Link href="/tattoo-voucher/" className="text-[#F5C542] underline hover:text-white">
                  Gift Vouchers page
                </Link>
                ) are <strong className="text-white">non-refundable for cash</strong> and cannot be
                redeemed as cash change, except where required by law. Every voucher is valid for a
                minimum of <strong className="text-white">3 years from the date of issue</strong>{' '}
                in accordance with Australian Consumer Law gift card rules.
              </p>
              <p>
                Vouchers are fully <strong className="text-white">transferable</strong> to another
                eligible recipient before redemption. Recipients redeeming a voucher for tattooing
                must still be 18 years or older and present valid government photo ID at the studio
                or mobile session. Standard booking and 48-hour reschedule rules apply once a
                voucher is used to lock a confirmed appointment date.
              </p>
            </div>
          </section>

          {/* 5. Artist-Initiated Cancellations */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <RefreshCcw className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                5. Artist-Initiated Cancellations
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                Your health, safety, and finished artwork always come first. If {SITE.name} or your
                scheduled artist must cancel or postpone your appointment due to illness, emergency,
                studio maintenance, or unforeseen travel disruptions, we will contact you as soon
                as possible using your booking phone number, WhatsApp, and email.
              </p>
              <p>
                In the event of an artist-initiated cancellation, you may choose between{' '}
                <strong className="text-white">priority rebooking</strong> on the earliest
                available calendar date (with your deposit carried over untouched) or a{' '}
                <strong className="text-white">full refund of your booking deposit</strong> upon
                request, returned via your original payment method. Approved refunds are typically
                processed within 5 business days of confirmation.
              </p>
            </div>
          </section>

          {/* 6. Australian Consumer Law */}
          <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                6. Australian Consumer Law (ACL) Compliance
              </h2>
            </div>
            <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
              <p>
                Nothing in this policy excludes, restricts, or modifies any consumer guarantee,
                right, or remedy conferred on you by the{' '}
                <strong className="text-white">Australian Consumer Law (ACL)</strong> under the{' '}
                <em>Competition and Consumer Act 2010 (Cth)</em> or applicable Queensland fair
                trading legislation.
              </p>
              <p>
                Our custom tattooing, piercing, and related services come with statutory guarantees
                that they will be delivered with due care and skill, be fit for the agreed purpose,
                and be provided within a reasonable time. Where a service fails to meet a consumer
                guarantee, you are entitled to an appropriate remedy under the ACL—such as a
                remedial touch-up, rectification, or refund where a major failure occurs. Please
                reach out directly so we can review any concern promptly and fairly.
              </p>
            </div>
          </section>

          {/* 7. Contact for Refund or Reschedule Requests */}
          <section className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl">
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                7. Contact for Refund or Reschedule Requests
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                To request a 48-hour reschedule, voucher transfer, or deposit review, contact us
                with your full name, booking reference, and scheduled appointment date so we can
                timestamp your notice immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <a
                href={`mailto:${SITE.email}`}
                className="bg-[#0B0C10] border border-white/10 hover:border-[#F5C542] rounded-xl p-4 flex items-center gap-3 transition"
              >
                <Mail className="w-4 h-4 text-[#F5C542] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block">Email</span>
                  <span className="text-white font-semibold truncate block">{SITE.email}</span>
                </div>
              </a>
              <a
                href={`tel:+${SITE.whatsapp}`}
                className="bg-[#0B0C10] border border-white/10 hover:border-[#F5C542] rounded-xl p-4 flex items-center gap-3 transition"
              >
                <Phone className="w-4 h-4 text-[#F5C542] shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block">Phone</span>
                  <span className="text-white font-semibold">{SITE.phone}</span>
                </div>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0B0C10] border border-white/10 hover:border-[#F5C542] rounded-xl p-4 flex items-center gap-3 transition"
              >
                <MessageCircle className="w-4 h-4 text-[#F5C542] shrink-0" />
                <div>
                  <span className="text-[10px] font-mono uppercase text-zinc-500 block">
                    WhatsApp
                  </span>
                  <span className="text-white font-semibold">+61 489 980 653</span>
                </div>
              </a>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-3 justify-between items-center">
              <div className="flex flex-wrap gap-4 text-xs text-zinc-400">
                <Link href="/terms/" className="hover:text-[#F5C542] transition">
                  Terms &amp; Conditions &rarr;
                </Link>
                <Link
                  href="/preparing-for-a-tattoo/"
                  className="hover:text-[#F5C542] transition"
                >
                  Preparing for Your Appointment &rarr;
                </Link>
              </div>
              <Link
                href="/book-tattoo-studio-near-me/"
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </div>
      <FaqSection path="/refund-policy/" {...PAGE_FAQS['/refund-policy/']} showDate={false} webPage={false} />
    </div>
  );
}
