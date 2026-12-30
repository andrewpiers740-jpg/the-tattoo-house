import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import Image from 'next/image';
import { PIERCING_DETAILED_SERVICES, PIERCING_PRICE_MENU, SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { ArrowRight, ShieldCheck, Sparkles, Gem, Clock, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Piercing Studio Near Me | Book The Tattoo House QLD',
  description:
    'Looking for a piercing studio near me? Body piercing from $45 in Bundaberg, with sterile needles and starter jewellery included. Book by appointment.',
  path: '/piercing-studio-near-me/',
  image: '/images/og-piercing-services.jpg',
});

export default function PiercingServicesPage() {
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
            name: 'Piercing Services',
            item: `${SITE_URL}/piercing-studio-near-me/`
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
        <PageBackdrop src="/images/piercing-studio-near-me-nose-rings.webp" alt="Close-up of nostril and septum rings, for anyone choosing a piercing studio near me" fill />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SURGICAL STEEL INCLUDED · TITANIUM UPGRADES</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
                Piercing Studio Near Me: Body Piercing in Bundaberg
              </h1>
              <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl">Need a piercing studio near me with clear prices? Every piercing uses sterile single-use needles and includes surgical steel jewellery, with titanium and 14k gold upgrades available, in our private Bundaberg suite or mobile Australia-wide.</p>
            </div>

            <div className="shrink-0">
              <Link
                href="/tattoo-artists-near-me/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5C542] hover:text-white transition group border-b border-[#F5C542]/40 pb-1 hover:border-white"
              >
                <span>MEET OUR PIERCERS</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Uniform Dark Card Grid */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PIERCING_DETAILED_SERVICES.map((serv) => (
            <div
              key={serv.id}
              className="group bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl"
            >
              {/* Tall portrait cover photo with dark scrim */}
              <Link href={`/services/${serv.slug}/`} tabIndex={-1} aria-hidden="true" className="block relative aspect-[3/4] w-full overflow-hidden bg-black">
                <Image
                  src={serv.coverImage}
                  alt={serv.coverAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/40 to-transparent" />
                
                {/* Price / Duration overlay tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
                  <span className="bg-black/80 backdrop-blur-md border border-white/10 text-zinc-300 px-2.5 py-1 rounded">
                    From ${serv.priceFrom} AUD
                  </span>
                  <span className="bg-[#F5C542]/90 text-black font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
                    {serv.duration}
                  </span>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-bold uppercase font-serif tracking-wide text-white group-hover:text-[#F5C542] transition">
                    <Link href={`/services/${serv.slug}/`}>{serv.name}</Link>
                  </h2>
                  <p className="text-xs text-[#9CA3AF] line-clamp-2 leading-relaxed">
                    {serv.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <Link
                    href={`/services/${serv.slug}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C542] group-hover:text-white transition"
                  >
                    <span>SEE THE WORK</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(serv.name)}`}
                    className="text-[11px] text-zinc-400 hover:text-[#F5C542] uppercase tracking-wider transition"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Piercing Menu & Price List Section */}
        <div className="mt-20 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TRANSPARENT STUDIO PRICING</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white">
              PIERCING MENU &amp; PRICE LIST
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Every procedure is performed in a private, sterile suite with autoclaved instruments and single-use needles. Strictly appointment-only at our Bundaberg QLD flagship or mobile Australia-wide.
            </p>
          </div>

          <div className="space-y-6">
            {PIERCING_PRICE_MENU.map((tier) => (
              <div
                key={tier.id}
                className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/40 rounded-2xl p-6 sm:p-8 transition shadow-xl space-y-6"
              >
                {/* Tier Header with Price on Left & Action on Right */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-black text-[#F5C542] font-mono tracking-tight">
                      {tier.basePrice}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold uppercase font-serif text-white tracking-wide">
                      {tier.tier}
                    </h3>
                  </div>

                  <Link
                    href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(tier.serviceName)}`}
                    className="inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow shrink-0"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Sub-categories and items */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {tier.items.map((sub, idx) => (
                    <div key={idx} className="space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 border-l-2 border-[#F5C542] pl-2.5">
                        {sub.category}
                      </h4>
                      <div className="space-y-2">
                        {sub.options.map((opt, optIdx) => (
                          <div
                            key={optIdx}
                            className="flex items-center justify-between text-xs py-1 border-b border-white/[0.03]"
                          >
                            <span className="text-zinc-200 font-medium">{opt.name}</span>
                            <span className="text-[#F5C542] font-mono font-semibold ml-2 shrink-0">
                              {opt.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Footnote */}
          <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 text-center max-w-4xl mx-auto shadow-inner">
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              <span className="text-[#F5C542] font-bold">*</span> Prices are from (AUD, incl. GST). Includes consultation, anatomy check, and standard Surgical Steel jewellery. Premium Titanium or 14k Solid Gold upgrades available.
            </p>
          </div>
        </div>

        {/* 2 Wide Promo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {/* Card 1: Curated Ear Stacks */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/40 rounded-xl p-8 flex flex-col justify-between space-y-6 transition">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5C542] uppercase">
                <Sparkles className="w-4 h-4" />
                <span>BESPOKE EAR CURATION & MAPPING</span>
              </div>
              <h3 className="text-2xl font-bold uppercase font-serif text-white tracking-wide">
                CURATED EAR STACKS & ANATOMY MAPPING
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Transform your ears into a curated gallery. Our specialists analyze your cartilage ridge angles, lobe proportions, and lifestyle to design multi-piercing suites featuring cohesive titanium metals, genuine Swarovski gemstones, and solid gold charms.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <span className="text-xs text-zinc-400">Complete Curation · Multi-Hole Styling</span>
              <Link
                href="/book-tattoo-studio-near-me/?service=Jewellery%20Styling%20%26%20Downsizing"
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow"
              >
                <span>BOOK EAR CURATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Implant-Grade Titanium Upgrades */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/40 rounded-xl p-8 flex flex-col justify-between space-y-6 transition">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5C542] uppercase">
                <Gem className="w-4 h-4" />
                <span>ASTM F136 TITANIUM & 14K GOLD</span>
              </div>
              <h3 className="text-2xl font-bold uppercase font-serif text-white tracking-wide">
                IMPLANT TITANIUM & POST DOWNSIZING
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Upgrade from standard surgical steel to ASTM F136 implant-grade titanium, a common choice for clients with nickel sensitivity, with electric voltage anodizing in champagne, rose gold, and bronze tones. Schedule essential post downsizing checks to keep healing angles pristine.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
              <span className="text-xs text-zinc-400">Premium Upgrade · Autoclave Sterilized</span>
              <Link
                href="/book-tattoo-studio-near-me/?service=Jewellery%20Styling%20%26%20Downsizing"
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow"
              >
                <span>SCHEDULE DOWNSIZING</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Full-width dark CTA bar: CUSTOM PIERCING QUESTIONS? GET IN TOUCH → */}
        <div className="mt-12 bg-black border border-white/[0.08] hover:border-[#F5C542]/50 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 transition shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold uppercase font-serif text-white tracking-wide">
              CUSTOM PIERCING QUESTIONS? GET IN TOUCH
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              Wondering if your anatomy suits a daith, industrial, or floating navel? Send photos directly or book a sterile in-studio anatomical consultation.
            </p>
          </div>
          <Link
            href="/contact-tattoo-shop-bundaberg/"
            className="shrink-0 inline-flex items-center gap-2 border border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542] hover:text-black font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-widest transition"
          >
            <span>SPEAK WITH A PIERCER</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Trust Footnote Bar */}
      <section className="border-t border-white/[0.08] bg-[#12141A]/50 py-8 text-center px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#F5C542]" />
            <span>Queensland Health Compliant Sterile Facility</span>
          </div>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F5C542]" />
            <span>Strictly Appointment-Only · Dedicated Private Suite</span>
          </div>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <span>75 Bourbong St, Bundaberg QLD & Mobile Australia-Wide</span>
        </div>
      </section>
      <PageGuide path="/piercing-studio-near-me/" />
      <FaqSection path="/piercing-studio-near-me/" {...PAGE_FAQS['/piercing-studio-near-me/']} />
    </div>
  );
}
