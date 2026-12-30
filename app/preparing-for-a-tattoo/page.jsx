import PageGuide from '@/components/PageGuide';
import { LastUpdated } from '@/components/FaqSection';
import { CONTENT_UPDATED } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import PreparationChecklist from '@/components/PreparationChecklist';
import { ShieldCheck, MapPin, Clock, Calendar, ArrowRight } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Preparing for a Tattoo | Checklist Before You Book',
  description:
    'Preparing for a tattoo? Use our checklist for sleep, food, skin care and ID, and know what to bring to your Bundaberg or mobile appointment.',
  path: '/preparing-for-a-tattoo/',
});

const PHASES = [
  {
    id: 'before-48h',
    eyebrow: 'Phase 01 · 24–48 Hours Before',
    title: 'Condition Your Skin & Body',
    intro:
      'Well-hydrated, calm skin accepts pigment cleanly, bleeds less, and recovers far more smoothly after your session.',
    items: [
      {
        id: 'hydrate',
        label: 'Drink plenty of water starting 48 hours prior',
        detail:
          'Aim for consistent hydration throughout the two days before your appointment so your skin feels supple rather than dry or tight.',
      },
      {
        id: 'moisturise',
        label: 'Gently moisturise the placement area daily',
        detail:
          'Apply a mild, fragrance-free lotion after showering leading up to your booking. Skip thick oils or heavy balms on the morning of your session.',
      },
      {
        id: 'sun-tan',
        label: 'Avoid sunburn, tanning beds, and fake tan',
        detail:
          'We cannot tattoo over peeling, blistered, or sunburned skin, and fake tan distorts stencil placement and natural undertone matching.',
      },
      {
        id: 'alcohol',
        label: 'Avoid alcohol and unnecessary blood-thinning substances',
        detail:
          'Alcohol and certain blood-thinners increase bleeding during tattooing, which can push pigment out and slow down work. Always consult your doctor before altering any prescribed medication.',
      },
    ],
  },
  {
    id: 'day-of',
    eyebrow: 'Phase 02 · On the Day of Your Session',
    title: 'Arrive Rested, Fed & Comfortable',
    intro:
      'A solid meal and smart clothing make a dramatic difference to your endurance, especially during half-day or full-day sessions.',
    items: [
      {
        id: 'sleep',
        label: 'Get a full night of uninterrupted sleep',
        detail:
          'Rest directly supports your nervous system, pain tolerance, and immune response when sitting for needle work.',
      },
      {
        id: 'meal',
        label: 'Eat a proper, balanced meal 1–2 hours beforehand',
        detail:
          'Never arrive on an empty stomach. Include slow-burning carbohydrates and protein to keep blood sugar steady and prevent light-headedness.',
      },
      {
        id: 'clothing',
        label: 'Wear loose, dark clothing with easy placement access',
        detail:
          'Choose relaxed cotton layers that keep the tattoo or piercing zone uncovered without cutting off circulation, and avoid white fabrics in case stray ink splashes.',
      },
      {
        id: 'snacks',
        label: 'Pack snacks and water for longer sittings',
        detail:
          'For sessions lasting 3 hours or more, bring electrolytes, lollies, or simple high-energy snacks so we can keep your energy steady during scheduled breaks.',
      },
    ],
  },
  {
    id: 'what-to-bring',
    eyebrow: 'Phase 03 · Essential Items',
    title: 'What to Bring With You',
    intro:
      'Keep your bag light and practical so check-in at our private suite is effortless and stress-free.',
    items: [
      {
        id: 'photo-id',
        label: 'Valid, unexpired 18+ government photo ID',
        detail:
          'Mandatory under Queensland law for all tattoo appointments (Driver licence, Proof of Age Card, or Passport). For eligible minor piercings (16+), both the minor and parent/legal guardian must bring matching ID plus Medicare or birth certificate proof.',
      },
      {
        id: 'headphones',
        label: 'Headphones & downloaded playlists or podcasts',
        detail:
          'Audio entertainment helps time pass comfortably during detailed linework and shading sessions while keeping the studio calm and focused.',
      },
      {
        id: 'charger',
        label: 'Phone charger or compact power bank',
        detail:
          'Useful if you are listening to music, watching a show, or coordinating pickup after a multi-hour sitting.',
      },
      {
        id: 'references',
        label: 'Any final saved reference images',
        detail:
          'Bring clear copies of any minor inspiration tweaks you want to discuss during the initial sizing and stencil check.',
      },
    ],
  },
  {
    id: 'mobile-setup',
    eyebrow: 'Phase 04 · Australia-Wide Mobile Visits',
    title: 'Preparing for a Mobile Session',
    intro:
      'Our mobile artists carry portable hospital-grade sterile barriers, single-use cartridges, and disinfectants nationwide. Preparing the room correctly lets us replicate studio sterility.',
    items: [
      {
        id: 'workspace',
        label: 'Provide a clean, flat workspace',
        detail:
          'Clear a sturdy table or bench near the chair or lounge area where sterile trays, inks, and wrapped equipment can be laid out safely.',
      },
      {
        id: 'lighting',
        label: 'Ensure bright, even room lighting',
        detail:
          'Natural daylight combined with overhead lighting allows precise linework, tonal blending, and accurate colour visibility (we also bring auxiliary task lighting).',
      },
      {
        id: 'power',
        label: 'Confirm close access to a standard power outlet',
        detail:
          'An accessible wall socket within 2–3 metres lets us run equipment, lighting, and sanitised charging stations without trailing cords across walkways.',
      },
      {
        id: 'pet-free',
        label: 'Maintain a calm, clean, pet-free setup area',
        detail:
          'Keep pets, young children, and heavy foot traffic outside the setup room so our artists maintain strict infection control from setup through final bandaging.',
      },
    ],
  },
  {
    id: 'arrival',
    eyebrow: 'Phase 05 · Studio Check-In',
    title: 'Studio Arrival & Check-In',
    intro:
      'Our Bundaberg studio operates strictly by appointment with zero walk-ins so every booking receives complete privacy and uninterrupted artist attention.',
    items: [
      {
        id: 'arrive-early',
        label: 'Arrive 10 minutes before your scheduled start time',
        detail:
          'Gives you time to check in at 75 Bourbong St, Bundaberg, QLD 4670, verify photo ID, complete consent paperwork, and settle in calmly.',
      },
      {
        id: 'solo',
        label: 'Plan to attend solo unless arranged ahead',
        detail:
          'Keeping the suite uncluttered maintains strict sterility and focus. Message us beforehand if you require a support person.',
      },
    ],
  },
];

const PREP_FAQS = [
  {
    q: 'When should I start preparing for a tattoo?',
    a: 'Start preparing for a tattoo about a week before your appointment. Moisturise daily, stay out of the sun and sleep well. Avoid alcohol for at least 24 hours beforehand, then eat a proper meal and bring your photo ID on the day.',
  },
  {
    q: 'Should I shave the tattoo area before arriving?',
    a: 'No—please leave shaving to your artist. Disposable sterile razors are used right before stencil application to avoid micro-cuts, razor burn, or irritation caused by home shaving.',
  },
  {
    q: 'Can I use topical numbing cream for my session?',
    a: 'Always discuss numbing cream with your artist beforehand, as certain formulas alter skin texture and pigment uptake. If approved, follow the product directions carefully and let us know what was applied upon arrival.',
  },
  {
    q: 'What if I wake up feeling sick on the day of my appointment?',
    a: `Do not push through illness for a tattoo or piercing—your immune system needs full strength to heal safely. Contact us as early as possible on ${SITE.phone} or ${SITE.email} so we can advise on rescheduling options.`,
  },
  {
    q: 'How late can I reschedule without losing my $300 AUD deposit?',
    a: 'You must provide at least 48 hours notice to transfer your deposit once to a new mutually agreed date. See our Refund & Cancellation Policy for full details.',
  },
];

export default function PreparingForAppointmentPage() {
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
            name: 'Preparing for Your Appointment',
            item: `${SITE_URL}/preparing-for-a-tattoo/`,
          },
        ],
      },
      {
        '@type': 'HowTo',
        name: 'How to Prepare for Your Tattoo or Piercing Appointment',
        description:
          'A step-by-step preparation checklist for appointment-only tattoo and piercing sessions at The Tattoo House Bundaberg QLD and mobile visits Australia-wide.',
        step: PHASES.map((phase) => ({
          '@type': 'HowToStep',
          name: phase.title,
          text: phase.items.map((i) => `${i.label}: ${i.detail}`).join(' '),
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/preparing-for-a-tattoo/#webpage`,
        url: `${SITE_URL}/preparing-for-a-tattoo/`,
        dateModified: CONTENT_UPDATED,
      },
      {
        '@type': 'FAQPage',
        mainEntity: PREP_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <PageBackdrop src="/images/preparing-for-a-tattoo-glass-of-water.webp" alt="Glass of water, a simple step when preparing for a tattoo" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero & Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4 border-b border-white/[0.08] pb-12">
          <div className="text-xs text-[#9CA3AF] tracking-wider uppercase font-mono">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>{' '}
            &gt; <span className="text-[#F5C542]">PREPARING FOR YOUR APPOINTMENT</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#12141A] border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>STUDIO &amp; MOBILE CHECKLIST</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            Preparing for a Tattoo or Piercing Appointment
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            Preparing for a tattoo is mostly simple habits. Use this interactive checklist for your tattoo or piercing
            session at {SITE.address} or via our Australia-wide mobile touring setup. Tick each step
            off as you get ready for appointment day.
          </p>
        </header>

        {/* Studio Hours Info Card */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                Flagship Studio
              </span>
              <p className="text-sm font-bold text-white font-serif">{SITE.address}</p>
              <p className="text-[#9CA3AF]">
                Strictly appointment-only &middot; Arrive 10 minutes before your session.
              </p>
            </div>
          </div>

          <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs w-full">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                Studio Hours (By Appointment)
              </span>
              <div className="flex justify-between text-zinc-200 pt-0.5">
                <span>Mon, Tue, Thu, Fri:</span>
                <span className="font-mono text-[#F5C542]">9:30 AM – 2:30 PM</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Wed, Sat, Sun:</span>
                <span className="font-mono uppercase font-semibold">Closed</span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Checklist & Accordion */}
        <PreparationChecklist phases={PHASES} faqs={PREP_FAQS} />

        {/* Related Guides & Booking CTA */}
        <section className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h2 className="text-2xl font-bold uppercase font-serif text-white">
              Need More Guidance?
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Read our{' '}
              <Link href="/your-first-tattoo/" className="text-[#F5C542] underline hover:text-white">
                First Tattoo Guide
              </Link>
              ,{' '}
              <Link href="/tattoo-aftercare/" className="text-[#F5C542] underline hover:text-white">
                Aftercare Guide
              </Link>
              , or{' '}
              <Link href="/refund-policy/" className="text-[#F5C542] underline hover:text-white">
                Refund &amp; Cancellation Policy
              </Link>
              .
            </p>
          </div>

          <Link
            href="/book-tattoo-studio-near-me/"
            className="shrink-0 inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition shadow-lg"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </div>
      <PageGuide path="/preparing-for-a-tattoo/" />
      <LastUpdated className="text-xs text-zinc-400 text-center pt-10" />
    </div>
  );
}
