import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import Image from 'next/image';
import { TATTOO_STYLES, SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { ArrowRight, Compass, Sparkles, Layers, ShieldCheck, Clock } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Tattoo Near Me | Book 14 Styles at The Tattoo House',
  description:
    'Searching for a tattoo near me? Compare 14 custom styles and prices, then book with a licensed artist in Bundaberg QLD or mobile Australia-wide.',
  path: '/tattoo-near-me/',
  image: '/images/og-tattoo-services.jpg',
});

export default function TattooServicesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tattoo Services',
            item: `${SITE_URL}/tattoo-near-me/`
          }
        ]
      },
      {
        '@type': 'TattooParlor',
        '@id': `${SITE_URL}/#organization`,
        name: SITE.name,
        url: `${SITE_URL}/`,
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: String(SITE.rating),
          bestRating: '5',
          worstRating: '1',
          ratingCount: String(SITE.reviewCount),
          reviewCount: String(SITE.reviewCount),
        }
      }
    ]
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Top Header & Hero Band */}
      <section className="border-b border-white/[0.08] relative isolate overflow-hidden">
        <PageBackdrop src="/images/tattoo-near-me-ink-kit.webp" alt="Tattoo inks and tools, for anyone looking for a tattoo near me in Bundaberg" fill />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>FIND YOUR STYLE · ARCHIVAL ARTISTRY</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
                Tattoo Near Me: 14 Custom Styles in Bundaberg
              </h1>
              <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl">If you are searching for a tattoo near me in Bundaberg, compare our 14 styles below. Each page shows examples, starting prices and the artist who works in that style, in the studio or mobile Australia-wide.</p>
            </div>

            <div className="shrink-0">
              <Link
                href="/tattoo-artists-near-me/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5C542] hover:text-white transition group border-b border-[#F5C542]/40 pb-1 hover:border-white"
              >
                <span>MEET OUR ARTISTS</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Uniform Dark Card Grid */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TATTOO_STYLES.map((style) => (
            <div
              key={style.id}
              className="group bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl"
            >
              {/* Tall portrait cover photo with dark scrim */}
              <Link href={`/services/${style.slug}/`} tabIndex={-1} aria-hidden="true" className="block relative aspect-[3/4] w-full overflow-hidden bg-black">
                <Image
                  src={style.coverImage}
                  alt={style.coverAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/40 to-transparent" />
                
                {/* Price / Category overlay tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
                  <span className="bg-black/80 backdrop-blur-md border border-white/10 text-zinc-300 px-2.5 py-1 rounded">
                    From ${style.priceFrom} AUD
                  </span>
                  <span className="bg-[#F5C542]/90 text-black font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
                    {style.duration}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-bold uppercase font-serif tracking-wide text-white group-hover:text-[#F5C542] transition">
                    <Link href={`/services/${style.slug}/`}>{style.name}</Link>
                  </h2>
                  <p className="text-xs text-[#9CA3AF] line-clamp-2 leading-relaxed">
                    {style.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <Link
                    href={`/services/${style.slug}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C542] group-hover:text-white transition"
                  >
                    <span>SEE THE WORK</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(style.name)}`}
                    className="text-[11px] text-zinc-400 hover:text-[#F5C542] uppercase tracking-wider transition"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2 Wide Promo Cards "By Size" */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {/* Card 1: Looking for a Small Tattoo? */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/40 rounded-xl p-8 flex flex-col justify-between space-y-6 transition">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5C542] uppercase">
                <Sparkles className="w-4 h-4" />
                <span>MICRO & SINGLE-PIECE APPOINTMENTS</span>
              </div>
              <h3 className="text-2xl font-bold uppercase font-serif text-white tracking-wide">
                LOOKING FOR A SMALL TATTOO?
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Minimalist script, micro-botanicals, delicate line art, and fine-needle symbols starting from $150 AUD. Scheduled with uninterrupted one-on-one artist focus, rapid healing protocols, and the same hospital-grade sterilization as our full-day backpieces.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <span className="text-xs text-zinc-400">1–2 Hours · Bundaberg or Mobile</span>
              <Link
                href="/book-tattoo-studio-near-me/?type=small"
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow"
              >
                <span>RESERVE SMALL SESSION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Planning a Sleeve or Back Piece? */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/40 rounded-xl p-8 flex flex-col justify-between space-y-6 transition">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5C542] uppercase">
                <Layers className="w-4 h-4" />
                <span>LARGE-SCALE IMMERSIVE ARTISTRY</span>
              </div>
              <h3 className="text-2xl font-bold uppercase font-serif text-white tracking-wide">
                PLANNING A SLEEVE OR BACK PIECE?
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Full arm sleeves, leg suits, chest panels (Hikae), and complete backpieces conceived as a unified anatomical composition. Multi-session pacing, dedicated full-day bookings, and bespoke 3D body curvature mapping starting from $1,200 AUD per day block.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <span className="text-xs text-zinc-400">Full Day Blocks · Dedicated Focus</span>
              <Link
                href="/book-tattoo-studio-near-me/?type=large"
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow"
              >
                <span>PLAN LARGE PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Full-width dark CTA bar: DON'T SEE YOUR STYLE? GET IN TOUCH → */}
        <div className="mt-12 bg-black border border-white/[0.08] hover:border-[#F5C542]/50 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 transition shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold uppercase font-serif text-white tracking-wide">
              DON&apos;T SEE YOUR STYLE? GET IN TOUCH
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              Our resident artists bring over 20+ combined years of bespoke tattooing experience across diverse worldwide genres. Tell us your concept.
            </p>
          </div>
          <Link
            href="/contact-tattoo-shop-bundaberg/"
            className="shrink-0 inline-flex items-center gap-2 border border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542] hover:text-black font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-widest transition"
          >
            <span>CONTACT STUDIO DIRECTLY</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Appointment-Only Trust Footnote Bar */}
      <section className="border-t border-white/[0.08] bg-[#12141A]/50 py-8 text-center px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
            <span>Strictly Appointment-Only · $300 AUD Deposit to Lock Date</span>
          </div>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F5C542]" />
            <span>Direct Artist Brief Review within 24–48 Hours</span>
          </div>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <span>75 Bourbong St, Bundaberg QLD & Mobile Australia-Wide</span>
        </div>
      </section>
      <PageGuide path="/tattoo-near-me/" />
      <FaqSection path="/tattoo-near-me/" {...PAGE_FAQS['/tattoo-near-me/']} />
    </div>
  );
}
