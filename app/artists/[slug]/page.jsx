import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { getArtistFaqs } from '@/src/data/pageFaqs';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ARTISTS, SITE, WORK_GALLERY, WORK_CATEGORY_PAGES, ALL_DETAILED_SERVICES } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { REVIEWS } from '@/src/data/reviews';
import TrustpilotStars from '@/components/TrustpilotStars';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock,
} from 'lucide-react';

const ARTIST_HEADING = {
  'sami-grace-atkins-fine-line-tattoo-artist': 'Fine Line Tattoo Artist in Bundaberg',
  'mikaela-atkins-realism-tattoo-artist': 'Realism Tattoo Artist in Bundaberg',
  'shannon-cooney-piercers-near-me': 'Piercers Near Me: Bundaberg Piercer & Tattoo Artist',
};

const ARTIST_META = {
  'sami-grace-atkins-fine-line-tattoo-artist': {
    title: 'Fine Line Tattoo Artist Sami Grace Atkins | Book Now',
    description:
      'Book fine line tattoo artist Sami Grace Atkins, owner of The Tattoo House Bundaberg, for fine line, florals and black and grey realism.',
  },
  'mikaela-atkins-realism-tattoo-artist': {
    title: 'Realism Tattoo Artist Mikaela Atkins | Book Bundaberg',
    description:
      'Book realism tattoo artist Mikaela Atkins at The Tattoo House Bundaberg for colour realism, neotraditional and Japanese fusion pieces.',
  },
  'shannon-cooney-piercers-near-me': {
    title: 'Piercers Near Me | Book Shannon Cooney in Bundaberg',
    description:
      'Looking for piercers near me? Book Shannon Cooney in Bundaberg for body piercing, American traditional tattoos, blackwork and cover-ups.',
  },
};

export async function generateStaticParams() {
  return ARTISTS.map((artist) => ({
    slug: artist.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const artist = ARTISTS.find((a) => a.slug === slug);

  if (!artist) {
    return buildMetadata({
      title: 'Artist Not Found | The Tattoo House',
      description: 'The requested artist profile could not be found at The Tattoo House.',
      path: `/artists/${slug}/`,
      noIndex: true,
    });
  }

  const meta = ARTIST_META[artist.slug];
  return buildMetadata({
    title: meta?.title || `${artist.name} | ${artist.role} | The Tattoo House`,
    description:
      meta?.description ||
      `${artist.bio} Strictly appointment-only at The Tattoo House, Bundaberg QLD & mobile Australia-wide.`,
    path: `/artists/${artist.slug}/`,
    image: '/images/og-studio.jpg',
    type: 'profile',
  });
}

export default async function ArtistProfilePage({ params }) {
  const { slug } = await params;
  const artist = ARTISTS.find((a) => a.slug === slug);

  if (!artist) {
    notFound();
  }

  const artistWorks = WORK_GALLERY.filter((w) => w.artist === artist.name).slice(0, 12);
  const artistReviews = REVIEWS.filter((r) => r.artist === artist.name).slice(0, 3);
  const relatedServices = ALL_DETAILED_SERVICES.filter((s) =>
    s.types?.some((t) => t.artistSlug === artist.slug)
  ).slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Artists', item: `${SITE_URL}/tattoo-artists-near-me/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: artist.name,
            item: `${SITE_URL}/artists/${artist.slug}/`,
          },
        ],
      },
      {
        '@type': 'Person',
        name: artist.name,
        jobTitle: artist.role,
        description: artist.bio,
        url: `${SITE_URL}/artists/${artist.slug}/`,
        worksFor: {
          '@type': 'TattooParlor',
          name: SITE.name,
          url: `${SITE_URL}/`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '75 Bourbong St',
            addressLocality: 'Bundaberg',
            addressRegion: 'QLD',
            postalCode: '4670',
            addressCountry: 'AU',
          },
        },
        knowsAbout: artist.specialties,
      },
    ],
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb & Hero */}
      <section className="border-b border-white/[0.08] bg-[#000000]/60 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#9CA3AF]">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <span className="text-zinc-600">&gt;</span>
              <Link href="/tattoo-artists-near-me/" className="hover:text-white transition">Artists</Link>
              <span className="text-zinc-600">&gt;</span>
              <span className="text-[#F5C542]">{artist.name}</span>
            </div>

            <Link
              href="/tattoo-artists-near-me/"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-[#F5C542] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Artists</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
                <Image
                  src={artist.image}
                  alt={artist.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Licensed QLD Resident Artist</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white">
                  {artist.name}
                  <span className="block text-lg sm:text-2xl text-[#F5C542] mt-3">{ARTIST_HEADING[artist.slug]}</span>
                </h1>
                <p className="text-sm font-semibold text-[#F5C542] tracking-wide uppercase">
                  {artist.role}
                </p>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                {artist.bio}
              </p>

              <div className="flex flex-wrap gap-2 text-xs text-zinc-300">
                {artist.specialties.map((spec, idx) => (
                  <span
                    key={idx}
                    className="bg-[#12141A] border border-white/10 px-3 py-1.5 rounded-lg"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Studio Rate
                  </span>
                  <span className="text-lg font-bold text-white font-serif">
                    From ${artist.rate}/hr
                  </span>
                </div>
                <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Deposit Required
                  </span>
                  <span className="text-lg font-bold text-[#F5C542] font-serif">
                    ${SITE.bookingDeposit} AUD
                  </span>
                </div>
                <div className="bg-[#12141A] border border-white/[0.08] rounded-xl p-4">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Bookings Status
                  </span>
                  <span className="text-lg font-bold text-[#00B67A] font-serif uppercase">
                    {artist.status === 'open' ? 'Open' : 'Waitlist'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  href={`/book-tattoo-studio-near-me/?artist=${artist.slug}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition shadow-xl"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book with {artist.name.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact-tattoo-shop-bundaberg/"
                  className="inline-flex items-center justify-center gap-2 bg-[#12141A] hover:bg-white/10 text-white border border-white/15 font-bold px-7 py-4 rounded-xl text-xs uppercase tracking-widest transition"
                >
                  <span>Ask a Question</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">
                Specialties &amp; Styles
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white mt-1">
                Services by {artist.name.split(' ')[0]}
              </h2>
            </div>
            <Link
              href="/tattoo-near-me/"
              className="text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:text-white transition"
            >
              View All Services &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((serv) => (
              <Link
                key={serv.id}
                href={`/services/${serv.slug}/`}
                className="group bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-xl p-6 flex flex-col justify-between space-y-4 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-400 uppercase">{serv.category}</span>
                    <span className="text-[#F5C542]">From ${serv.priceFrom} AUD</span>
                  </div>
                  <h3 className="text-lg font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition">
                    {serv.name}
                  </h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-2">
                    {serv.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Artist Portfolio Highlights */}
      {artistWorks.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">
                Selected Work
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white mt-1">
                Portfolio Highlights
              </h2>
            </div>
            <Link
              href="/tattoo-studios-near-me/"
              className="text-xs font-bold uppercase tracking-wider text-[#F5C542] hover:text-white transition"
            >
              Full Gallery &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artistWorks.map((work) => (
              <Link
                key={work.id}
                href={`/services/${WORK_CATEGORY_PAGES[work.category]}/`}
                className="block bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-xl overflow-hidden shadow-xl transition"
              >
                <div className="relative aspect-[4/5] bg-black">
                  <Image
                    src={work.image}
                    alt={`${work.alt} by ${artist.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 space-y-1">
                  <span className="text-[11px] font-mono uppercase text-[#F5C542]">
                    {work.category}
                  </span>
                  <h3 className="text-base font-bold font-serif text-white">
                    {work.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Client Reviews for this Artist */}
      {artistReviews.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00B67A]">
              Trustpilot Feedback
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white mt-1">
              Reviews for {artist.name.split(' ')[0]}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artistReviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#12141A] border border-white/[0.08] rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <TrustpilotStars rating={review.rating} size="sm" />
                  <span className="text-[11px] text-zinc-500">{review.date}</span>
                </div>
                <h3 className="text-sm font-bold font-serif text-white">{review.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-4">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px]">
                  <span className="text-white font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#00B67A]" />
                    {review.author}
                  </span>
                  <span className="text-zinc-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {review.type === 'studio' ? 'Bundaberg' : 'Mobile'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Booking Callout */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-8 sm:p-12 space-y-5 shadow-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
            <Sparkles className="w-4 h-4" />
            <span>Strictly Appointment-Only</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white">
            Reserve a Session with {artist.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
            In-studio appointments at 75 Bourbong St, Bundaberg QLD or mobile sessions across Australia. Every brief is reviewed personally within 24–48 hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href={`/book-tattoo-studio-near-me/?artist=${artist.slug}`}
              className="inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-widest transition"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <div className="inline-flex items-center justify-center gap-2 text-xs text-zinc-400">
              <Clock className="w-4 h-4 text-[#F5C542]" />
              <span>Mon, Tue, Thu, Fri · 9:30 AM – 2:30 PM</span>
            </div>
          </div>
        </div>
      </section>
      <PageGuide path={`/artists/${artist.slug}/`} />
      <FaqSection path={`/artists/${artist.slug}/`} {...getArtistFaqs(artist)} />
    </div>
  );
}
