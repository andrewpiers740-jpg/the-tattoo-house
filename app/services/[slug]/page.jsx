import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { getServiceFaqs } from '@/src/data/pageFaqs';
import { SERVICE_SEO } from '@/src/data/serviceGuides';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ALL_DETAILED_SERVICES, ARTISTS, getServiceBySlug, SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { getMerchantReturnPolicySchema, getAggregateRatingSchema } from '@/lib/schema';
import TrustpilotStars from '@/components/TrustpilotStars';
import ServiceGalleryLightbox from '@/components/ServiceGalleryLightbox';
import {
  ArrowRight,
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  Check,
  Sparkles,
  ChevronRight,
  Award,
  Layers,
  Sparkle
} from 'lucide-react';

export async function generateStaticParams() {
  return ALL_DETAILED_SERVICES.map((s) => ({
    slug: s.slug
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: 'Service Not Found | The Tattoo House',
      description: 'The requested service was not found at The Tattoo House.',
      path: `/services/${slug}/`,
      noIndex: true,
    });
  }

  const seo = SERVICE_SEO[service.slug];

  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/services/${service.slug}/`,
    image: service.coverImage || '/images/og-studio.jpg',
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const isPiercing = service.category === 'Piercing';
  const parentHubHref = isPiercing ? '/piercing-studio-near-me/' : '/tattoo-near-me/';
  const parentHubLabel = isPiercing ? 'PIERCING SERVICES' : 'TATTOO SERVICES';
  const bookingUrl = `/book-tattoo-studio-near-me/?service=${encodeURIComponent(service.name)}`;

  // JSON-LD Structured Data
  const jsonLd = {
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
            name: parentHubLabel,
            item: `${SITE_URL}${parentHubHref}`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.name,
            item: `${SITE_URL}/services/${service.slug}/`
          }
        ]
      },
      {
        '@type': 'Service',
        name: `${service.name} (${parentHubLabel})`,
        provider: {
          '@type': 'TattooParlor',
          '@id': `${SITE_URL}/#organization`,
          name: SITE.name,
          telephone: SITE.phone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '75 Bourbong St',
            addressLocality: 'Bundaberg',
            addressRegion: 'QLD',
            postalCode: '4670',
            addressCountry: 'AU'
          },
          aggregateRating: getAggregateRatingSchema()
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Queensland' },
          { '@type': 'Country', name: 'Australia' }
        ],
        description: service.shortDesc,
        offers: {
          '@type': 'Offer',
          price: service.priceFrom,
          priceCurrency: 'AUD',
          availability: 'https://schema.org/InStock',
          validFrom: '2026-01-01',
          hasMerchantReturnPolicy: getMerchantReturnPolicySchema()
        }
      }
    ]
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HERO BANNER (Full-bleed moody photo with dark scrim) */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center border-b border-white/[0.08] overflow-hidden bg-black">
        {/* Full-bleed background photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src={service.coverImage || '/images/og-studio.jpg'}
            alt={service.coverAlt || ''}
            fill
            sizes="100vw"
            priority
            className="object-cover object-center brightness-90"
            referrerPolicy="no-referrer"
          />
          {/* Measured multi-layer dark scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Eyebrow Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5C542]">
              <Link href={parentHubHref} className="hover:underline hover:text-white transition">
                — {parentHubLabel}
              </Link>
              <span className="text-zinc-500">•</span>
              <span className="text-zinc-300">{service.name}</span>
            </div>

            {/* Primary Page Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
              {SERVICE_SEO[service.slug].h1}
            </h1>

            {/* 2-line explanation */}
            <p className="text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed font-normal max-w-2xl">
              {SERVICE_SEO[service.slug].sub} {service.heroSubtitle || service.shortDesc}
            </p>

            {/* Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href={bookingUrl}
                className="inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition shadow-2xl"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK YOUR SESSION</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/tattoo-artists-near-me/"
                className="inline-flex items-center justify-center gap-2 bg-[#12141A]/80 hover:bg-white/10 text-white border border-white/20 font-bold px-7 py-4 rounded-xl text-xs uppercase tracking-widest transition"
              >
                <span>FIND YOUR ARTIST</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP & 4-COLUMN CREDIBILITY BAR */}
      <section className="bg-[#12141A] border-b border-white/[0.08] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Trust Strip */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-white/[0.06] text-xs">
            <div className="flex items-center gap-3">
              <span className="text-white font-bold tracking-wide">Trustpilot</span>
              <TrustpilotStars rating={5} size="sm" />
              <span className="text-zinc-400">
                <strong className="text-white font-bold">4.9 / 5.0</strong> based on 420+ verified Australian bookings
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>Studio: Mon, Tue, Thu, Fri 9:30 AM – 2:30 PM</span>
              </span>
              <span className="hidden sm:inline text-zinc-600">·</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F5C542]" />
                <span>75 Bourbong St, Bundaberg QLD & Mobile Nationwide</span>
              </span>
            </div>
          </div>

          {/* 4 Equal Dark Bordered Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">
                Standard-Setting
              </span>
              <h2 className="text-sm font-bold uppercase font-serif text-white tracking-wide">
                LICENSED QLD STUDIO
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Hospital-grade autoclave sterilization, single-use barrier wraps, and medical infection control.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">
                Zero Walk-Ins
              </span>
              <h2 className="text-sm font-bold uppercase font-serif text-white tracking-wide">
                STRICTLY APPOINTMENT ONLY
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                100% uninterrupted artist focus on your piece without distractions or crowded lobbies.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">
                Local Flagship
              </span>
              <h2 className="text-sm font-bold uppercase font-serif text-white tracking-wide">
                BUNDABERG SINCE 2022
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Permanent flagship at 75 Bourbong St with mobile touring artists servicing clients Australia-wide.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-5 space-y-2">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">
                Clinical Rigor
              </span>
              <h2 className="text-sm font-bold uppercase font-serif text-white tracking-wide">
                SAME HYGIENE, EVERY SESSION
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Sterile single-use needles and the same hygiene protocols for both studio and mobile sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "ABOUT THE STYLE" SPLIT SECTION */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: What is [Style]? */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F5C542] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TECHNIQUE & PHILOSOPHY</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
                {service.whatIs?.title || `WHAT IS A ${service.name.toUpperCase()}?`}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
              {service.whatIs?.paragraphs?.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Technical Specifications */}
            {service.whatIs?.technicalSpecs && (
              <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#F5C542]">
                  TECHNICAL SPECIFICATIONS & NEEDLE RIGOR
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {service.whatIs.technicalSpecs.map((spec, i) => (
                    <div key={i} className="border-l border-[#F5C542]/40 pl-3 space-y-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#9CA3AF] block font-mono">
                        {spec.label}
                      </span>
                      <p className="text-xs sm:text-sm text-white font-medium">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Related Styles Links */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 space-y-6">
              <div className="border-b border-white/[0.08] pb-3">
                <h3 className="text-sm font-bold uppercase font-serif tracking-wider text-white">
                  RELATED DISCIPLINES
                </h3>
                <p className="text-[11px] text-[#9CA3AF]">
                  Complementary aesthetics that pair beautifully with {service.name}.
                </p>
              </div>

              <div className="space-y-3">
                {service.relatedStyles?.map((rel, i) => (
                  <Link
                    key={i}
                    href={getServiceBySlug(rel.slug) ? `/services/${rel.slug}/` : '/piercing-studio-near-me/'}
                    className="group block p-3.5 rounded-lg bg-[#0B0C10] border border-white/[0.06] hover:border-[#F5C542] transition"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition">
                        {rel.name}
                      </h4>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#F5C542] group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-[11px] text-[#9CA3AF] line-clamp-1 mt-1">
                      {rel.desc}
                    </p>
                  </Link>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href={parentHubHref}
                  className="block text-center text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:text-white transition py-2 border-t border-white/[0.06]"
                >
                  ← All {parentHubLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "TYPES OF [STYLE] WE TATTOO" 3-COLUMN CARD GRID */}
      {service.types && service.types.length > 0 && (
        <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
          <div className="space-y-3 text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-wider text-[#F5C542] uppercase font-mono">
              CURATED SPECIALIZATIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              {isPiercing ? `TYPES OF ${service.name.toUpperCase()}` : `TYPES OF ${service.name.toUpperCase()} WE TATTOO`}
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Mastered variations and specialized techniques delivered by our resident artists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.types.map((type, i) => (
              <div
                key={i}
                className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/50 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 transition shadow-xl group"
              >
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5C542]/10 border border-[#F5C542]/20 flex items-center justify-center text-[#F5C542] text-xs font-bold font-mono">
                    0{i + 1}
                  </div>
                  <h3 className="text-lg font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition tracking-wide">
                    {type.title}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {type.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="text-[11px] text-zinc-400">
                    Lead:{' '}
                    {(() => {
                      const artistSlug =
                        type.artistSlug || ARTISTS.find((a) => a.name === type.artist)?.slug;
                      return artistSlug ? (
                        <Link
                          href={`/artists/${artistSlug}/`}
                          className="text-white font-medium hover:text-[#F5C542] underline-offset-2 hover:underline transition"
                        >
                          {type.artist}
                        </Link>
                      ) : (
                        <span className="text-white font-medium">{type.artist}</span>
                      );
                    })()}
                  </div>
                  <Link
                    href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(service.name)}&type=${encodeURIComponent(type.title)}`}
                    className="text-xs font-bold text-[#F5C542] hover:text-white uppercase tracking-wider flex items-center gap-1"
                  >
                    <span>Request</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. "KNOW BEFORE YOU BOOK" 3-COLUMN INFO ROW */}
      {service.knowBefore && (
        <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
          <div className="space-y-3 text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-wider text-[#F5C542] uppercase font-mono">
              ESSENTIAL CONSULTATION ADVICE
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              KNOW BEFORE YOU BOOK
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Expert anatomical insights from our artists to ensure your piece heals flawlessly and maintains clarity over decades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Box 1: Placement */}
            <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542] block">
                01 · PLACEMENT
              </span>
              <h3 className="text-base font-bold uppercase font-serif text-white tracking-wide">
                OPTIMAL BODY CANVAS
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                {service.knowBefore.placement}
              </p>
            </div>

            {/* Box 2: Ageing */}
            <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542] block">
                02 · AGEING & HEALING
              </span>
              <h3 className="text-base font-bold uppercase font-serif text-white tracking-wide">
                LIFETIME RESILIENCE
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                {service.knowBefore.ageing}
              </p>
            </div>

            {/* Box 3: Popular Designs */}
            <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542] block">
                03 · POPULAR DESIGNS
              </span>
              <h3 className="text-base font-bold uppercase font-serif text-white tracking-wide">
                SIGNATURE REQUESTS
              </h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                {service.knowBefore.popularDesigns}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 6. PAST WORK GALLERY (RECENT [STYLE] WORK + Lightbox Modal) */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-wider text-[#F5C542] uppercase font-mono">
              CURATED PORTFOLIO
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              {service.category === 'Piercing' ? 'PLACEMENT & JEWELLERY IDEAS' : `${service.name.toUpperCase()} INSPIRATION`}
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              {service.category === 'Piercing'
                ? 'Licensed reference photos to help you choose a placement and jewellery style. They do not show our clients.'
                : 'Pieces from our studio portfolio. Select any photo to view it larger.'}
            </p>
          </div>

          <Link
            href="/tattoo-studios-near-me/"
            className="text-xs font-bold uppercase tracking-widest text-[#F5C542] hover:text-white transition flex items-center gap-1.5 shrink-0"
          >
            <span>VIEW ALL WORKS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ServiceGalleryLightbox gallery={service.gallery} styleName={service.name} />
      </section>

      {/* 7. BOTTOM BOOKING CONVERSION BAR */}
      <section className="py-16 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-8 sm:p-12 space-y-6 shadow-2xl relative overflow-hidden">
          <div className="space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
              <Calendar className="w-4 h-4" />
              <span>DIRECT ARTIST RESERVATION</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              READY TO BOOK YOUR {service.name.toUpperCase()} SESSION?
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Our resident artists review every design brief directly within 24–48 hours. Strictly appointment-only — $300 AUD deposit required to permanently lock your date in Bundaberg or Australia-wide mobile tour.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={bookingUrl}
              className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-10 py-4 rounded-xl text-xs uppercase tracking-widest transition shadow-2xl"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK THIS SERVICE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact-tattoo-shop-bundaberg/"
              className="inline-flex items-center gap-2 text-zinc-300 hover:text-white text-xs uppercase tracking-widest px-6 py-4"
            >
              <span>Ask a Question First</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-white/[0.06] text-[11px] text-zinc-500 flex flex-wrap items-center justify-center gap-4">
            <span>· 5% New Client Discount (Code: newbie)</span>
            <span>· 10% Crypto Discount</span>
            <span>· 48-Hour Reschedule Flexibility</span>
          </div>
        </div>
      </section>
      <PageGuide path={`/services/${service.slug}/`} />
      <FaqSection path={`/services/${service.slug}/`} {...getServiceFaqs(service)} />
    </div>
  );
}
