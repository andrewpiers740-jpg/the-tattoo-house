import PageGuide from '@/components/PageGuide';
import FaqAccordion from '@/components/FaqAccordion';
import { LastUpdated } from '@/components/FaqSection';
import { CONTENT_UPDATED } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { ARTISTS, SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import {
  Sparkles,
  Palette,
  Activity,
  ShieldCheck,
  Calendar,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'First Tattoo Guide | Plan & Book With Confidence QLD',
  description:
    'Planning your first tattoo? Compare ideas, placements and pain, learn how deposits and QLD 18+ ID rules work, then book with a licensed artist.',
  path: '/your-first-tattoo/',
  image: '/images/og-first-tattoo.jpg',
});

const FIRST_TATTOO_FAQS = [
  {
    q: 'How much does a first tattoo cost at The Tattoo House?',
    a: 'Fine line and micro pieces start from $150 AUD, while larger realism, Japanese, or custom projects are quoted by size, placement, and session time. Every confirmed booking requires a $300 AUD deposit credited toward your final balance. New clients can use code newbie for 5% off, or save 10% when paying via crypto.',
  },
  {
    q: 'Do I need photo ID to be tattooed in Queensland?',
    a: 'Yes. Under Section 19 of the Queensland Summary Offences Act 2005, you must be 18 years or older to be tattooed—even with parental consent. Every client must present valid, unexpired government-issued photographic ID on arrival.',
  },
  {
    q: 'Where is the least painful place to get a first tattoo?',
    a: 'Most first-time clients report the mildest discomfort on fleshier areas with thicker skin and fewer surface nerves, including the outer upper arm, forearm, upper shoulder, and outer calf.',
  },
  {
    q: 'Will I see my custom design before the needle touches my skin?',
    a: 'Yes. Our artists review every brief within 24–48 hours and always complete a stencil placement, proportion, and sizing check with you in the mirror before beginning your session.',
  },
  {
    q: 'Can I book it as a mobile visit outside Bundaberg?',
    a: 'Yes. In addition to our flagship studio at 75 Bourbong St, Bundaberg QLD, we offer private Australia-wide mobile sessions with the same hospital-grade hygiene standards and quoted travel logistics.',
  },
];

const PLACEMENTS = [
  {
    spot: 'Outer Upper Arm & Bicep',
    level: 'Low Discomfort',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    notes: 'Thick skin, steady muscle cushioning, and effortless visibility during healing. Ideal for fine line, realism, and traditional pieces.',
  },
  {
    spot: 'Outer Forearm',
    level: 'Low–Mild',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    notes: 'A classic first-tattoo canvas offering flat geometry for botanical stems, lettering, micro-realism, and clean linework.',
  },
  {
    spot: 'Upper Shoulder & Outer Calf',
    level: 'Low–Mild',
    badgeClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    notes: 'Minimal bone proximity makes longer sitting sessions comfortable, and clothing coverage is simple for workplace flexibility.',
  },
  {
    spot: 'Inner Forearm & Wrist',
    level: 'Moderate',
    badgeClass: 'bg-amber-500/15 text-[#F5C542] border-[#F5C542]/30',
    notes: 'Slightly thinner skin near tendons creates sharper sensation on delicate strokes, though shorter session times keep it manageable.',
  },
  {
    spot: 'Ribs & Sternum',
    level: 'High Sensitivity',
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/30',
    notes: 'Thin tissue directly over bone plus natural breathing movement make these spots noticeably sharper. Best paced with calm breathing and breaks.',
  },
  {
    spot: 'Hands, Fingers & Feet',
    level: 'High Sensitivity',
    badgeClass: 'bg-red-500/15 text-red-400 border-red-500/30',
    notes: 'Dense nerve endings combined with frequent friction mean higher discomfort and faster natural fading that often requires future touch-ups.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Submit Your Brief & Style References',
    desc: 'Send us your concept notes, preferred placement, approximate size in centimetres, and 2–4 reference images via our online booking form. Resident artists Sami Grace, Mikaela, and Shannon personally review every brief within 24–48 hours.',
  },
  {
    step: '02',
    title: `Lock Your Date with a $${SITE.bookingDeposit} AUD Deposit`,
    desc: `Once your artist confirms your concept and estimated sitting length, a $${SITE.bookingDeposit} AUD booking deposit locks your calendar slot. First-time clients can enter code newbie for 5% off eligible services, and crypto payments receive a 10% discount.`,
  },
  {
    step: '03',
    title: 'Prepare Calmly & Bring 18+ Photo ID',
    desc: 'Follow our checklist the day before: hydrate generously, sleep well, eat a hearty meal 1–2 hours beforehand, wear loose dark clothing, and pack your unexpired government photo ID for check-in at our private suite.',
  },
  {
    step: '04',
    title: 'Stencil Placement & Sizing Check',
    desc: 'On the day, we size, print, and position your custom stencil directly on your skin so you can inspect the flow from multiple angles in the mirror. Nothing starts until you are 100% happy with the placement and scale.',
  },
  {
    step: '05',
    title: 'Tattooing, Wrap & Aftercare Walkthrough',
    desc: 'You relax in a private, quiet room with zero walk-in distractions while single-use sterile cartridges are opened right in front of you. Once finished, we clean the piece, apply protective dressing, and talk you through every stage of healing.',
  },
];

export default function YourFirstTattooPage() {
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
            name: 'Your First Tattoo',
            item: `${SITE_URL}/your-first-tattoo/`,
          },
        ],
      },
      {
        '@type': 'Article',
        headline: 'Your First Tattoo Guide | The Tattoo House Bundaberg',
        description:
          'A complete welcoming guide for first-time tattoo clients covering styles, artist matching, placement comfort, booking deposits, Queensland 18+ ID rules, and aftercare.',
        author: {
          '@type': 'Organization',
          name: SITE.name,
          url: `${SITE_URL}/`,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE.name,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}${SITE.logo}`,
          },
        },
        mainEntityOfPage: `${SITE_URL}/your-first-tattoo/`,
        image: `${SITE_URL}/images/og-first-tattoo.jpg`,
        datePublished: '2026-01-15',
        dateModified: CONTENT_UPDATED,
      },
      {
        '@type': 'FAQPage',
        mainEntity: FIRST_TATTOO_FAQS.map((item) => ({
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
      <PageBackdrop src="/images/first-tattoo-artist-sketching.webp" alt="Artist sketching a design for a first tattoo" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Hero & Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4 border-b border-white/[0.08] pb-12">
          <div className="text-xs text-[#9CA3AF] tracking-wider uppercase font-mono">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>{' '}
            &gt; <span className="text-[#F5C542]">YOUR FIRST TATTOO</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#12141A] border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FIRST-TIME CLIENT WELCOME GUIDE</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            First Tattoo Guide: Ideas, Placement &amp; Booking
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            Your first tattoo should feel calm, exciting, and completely unhurried. Whether
            you are visiting our appointment-only flagship at {SITE.address} or booking our
            Australia-wide mobile service, here is everything you need to know to plan with
            confidence from your very first idea to healed artwork.
          </p>
        </header>

        {/* Welcome Intro Card */}
        <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl text-sm text-zinc-300 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white">
            Why an Appointment-Only Studio Matters for First-Timers
          </h2>
          <p>
            Traditional walk-in shops can feel noisy and intimidating when you are sitting in the
            chair for the first time. At {SITE.name}, every session is scheduled strictly by
            appointment. When you step through the door, your artist&apos;s room is prepared solely
            for you—no rushed conversations over a crowded front counter, no constant interruptions,
            and no pressure to approve a design before you feel genuinely ready.
          </p>
          <p>
            Our team answers every question plainly, walks you through stencil sizing and anatomical
            flow, and opens every sterile single-use needle cartridge and barrier wrap in front of
            you. If you are travelling from interstate or prefer the comfort of a private room at
            home, our Australia-wide mobile touring setup brings the exact same clinical standard
            directly to you.
          </p>
        </section>

        {/* Section 1: Choosing Your Style & Artist */}
        <section className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
              <Palette className="w-4 h-4" />
              <span>Section 01</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white">
              Choosing Your Style &amp; Matching With an Artist
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-3xl">
              You do not need a finished drawing to reach out—just a clear direction on the look
              and mood you love. Here is how our core first-tattoo styles compare and which resident
              artist is best suited to your piece:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-zinc-300">
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold font-serif text-white">Fine Line &amp; Minimalist</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Clean single-needle or tight-liner botanicals, meaningful coordinates, delicate
                script, and subtle symbols. Lighter visual weight and quick healing make this one of
                the most popular entry points for first-time clients.
              </p>
            </div>
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold font-serif text-white">Black &amp; Grey Realism</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Photographic portraits, wildlife, clocks, florals, and cinematic shadow gradients.
                Best suited to medium or larger canvases like the outer arm, forearm, or calf where
                subtle shading has room to breathe and age cleanly.
              </p>
            </div>
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold font-serif text-white">Custom Design &amp; Illustrative</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                One-off hand-drawn compositions built around your story, combining clean outlines
                with stippled or soft shaded textures tailored to wrap naturally around your muscle
                and bone structure.
              </p>
            </div>
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 space-y-2">
              <h3 className="text-lg font-bold font-serif text-white">Colour &amp; Traditional Classics</h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                Bold outlines, vibrant neotraditional palettes, Japanese fusion, and timeless
                American traditional flash built for unmistakable longevity and crisp contrast over
                decades.
              </p>
            </div>
          </div>

          {/* Artist Match Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTISTS.map((artist) => (
              <div
                key={artist.id}
                className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/50 rounded-2xl p-6 flex flex-col justify-between space-y-4 transition"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                    {artist.role}
                  </span>
                  <h3 className="text-lg font-bold font-serif text-white">{artist.name}</h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">{artist.bio}</p>
                </div>
                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <Link
                    href={`/artists/${artist.slug}/`}
                    className="text-[#F5C542] font-bold hover:text-white transition"
                  >
                    View Profile &rarr;
                  </Link>
                  <Link
                    href={`/book-tattoo-studio-near-me/?artist=${artist.slug}`}
                    className="text-zinc-300 hover:text-white transition"
                  >
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Placements & Pain Guide */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
              <Activity className="w-4 h-4" />
              <span>Section 02</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white">
              Best First-Tattoo Placements &amp; Pain Guide
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-3xl">
              Every person experiences tattoo sensation differently, and hydration, sleep, and
              session length all play a major role. Use this studio comparison to choose a spot
              that matches your comfort level:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLACEMENTS.map((item) => (
              <div
                key={item.spot}
                className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold font-serif text-white">{item.spot}</h3>
                </div>
                <span
                  className={`inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${item.badgeClass}`}
                >
                  {item.level}
                </span>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.notes}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 text-xs text-zinc-400 leading-relaxed">
            <strong className="text-white">Artist Tip:</strong> Most clients describe lower-pain
            areas as a warm scratching or steady buzzing sensation rather than sharp pain. If you
            feel anxious about discomfort, start with a 1–2 hour outer arm or forearm design so you
            can gauge how your body reacts before planning a full-day sleeve or rib piece.
          </div>
        </section>

        {/* Section 3: Step-by-Step */}
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Section 03</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white">
              What to Expect Step by Step
            </h2>
            <p className="text-sm text-[#9CA3AF] leading-relaxed max-w-3xl">
              From your initial concept message through to fresh wrapping and aftercare, here is the
              exact journey for every first-time booking:
            </p>
          </div>

          <div className="space-y-4">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] font-mono font-bold text-sm flex items-center justify-center shrink-0">
                  {s.step}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-serif text-white">{s.title}</h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#12141A] border border-[#F5C542]/30 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-[#F5C542] font-bold uppercase tracking-wider block">
                New-Client &amp; Crypto Savings
              </span>
              <p className="text-zinc-300">
                Enter code <span className="font-mono text-white font-bold">newbie</span> for{' '}
                <strong className="text-white">5% off</strong> eligible first-time sessions, or
                enjoy <strong className="text-white">10% off</strong> when paying with crypto. We
                also accept Bank Transfer (OSKO) and PayID.
              </p>
            </div>
            <Link
              href="/refund-policy/"
              className="text-[#F5C542] hover:text-white font-bold uppercase tracking-wider shrink-0 transition"
            >
              Deposit Policy &rarr;
            </Link>
          </div>
        </section>

        {/* Section 4: QLD 18+ Photo ID Rule */}
        <section className="bg-[#12141A] border border-red-500/30 rounded-2xl p-6 sm:p-10 space-y-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
              18+
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                Queensland 18+ Government Photo ID Rule
              </h2>
              <span className="text-xs text-zinc-400">
                Summary Offences Act 2005 (QLD) &middot; Strictly enforced
              </span>
            </div>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            In Queensland, tattooing anyone under the age of 18 is strictly prohibited by law—even
            with written or in-person parental consent. Every tattoo client must bring an original,
            unexpired <strong className="text-white">government-issued photographic ID</strong>{' '}
            (Australian Driver&apos;s Licence, Queensland Proof of Age Card, or International
            Passport). Digital screenshots or expired cards cannot be accepted, and arriving without
            valid ID results in cancellation and forfeiture of the booking deposit.
          </p>
          <div className="flex items-center gap-2 text-xs text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              Check our complete{' '}
              <Link href="/preparing-for-a-tattoo/" className="underline hover:text-white">
                appointment checklist
              </Link>{' '}
              and{' '}
              <Link href="/tattoo-aftercare/" className="underline hover:text-white">
                healing roadmap
              </Link>{' '}
              before you arrive.
            </span>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white text-center">
            Common Questions
          </h2>
          <FaqAccordion items={FIRST_TATTOO_FAQS} />
        </section>

        {/* Direct CTAs */}
        <section className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="space-y-2 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Bundaberg QLD &amp; Mobile Australia-Wide</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white">
              Ready to Plan Your First Piece?
            </h2>
            <p className="text-sm text-[#9CA3AF]">
              Browse our 14 signature styles for inspiration or send your brief directly to our
              artists for a calm, obligation-free review within 24–48 hours.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/tattoo-near-me/"
              className="inline-flex items-center justify-center gap-2 bg-black/70 hover:bg-white/10 text-white border border-white/20 font-bold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition"
            >
              <span>Explore Tattoo Styles</span>
              <ArrowRight className="w-4 h-4 text-[#F5C542]" />
            </Link>
            <Link
              href="/book-tattoo-studio-near-me/"
              className="inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your First Session</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-zinc-500 pt-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F5C542]" /> Licensed QLD Studio
            </span>
            <span>&middot;</span>
            <span>Strictly Appointment-Only</span>
            <span>&middot;</span>
            <span>5% Off Code: newbie</span>
          </div>
        </section>
      </div>
      <PageGuide path="/your-first-tattoo/" />
      <LastUpdated className="text-xs text-zinc-400 text-center pt-10" />
    </div>
  );
}
