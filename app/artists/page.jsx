import Link from 'next/link';
import Image from 'next/image';
import { ARTISTS, SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { ArrowRight, Sparkles, ShieldCheck, Calendar } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Resident Artists & Piercers | The Tattoo House Bundaberg',
  description:
    'Meet Sami Grace Atkins, Mikaela Atkins & Shannon Cooney—licensed tattoo artists & body piercers at The Tattoo House Bundaberg & mobile Australia-wide.',
  path: '/artists/',
  image: '/images/studio_luxury_interior.jpg',
});

export default function ArtistsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Resident Artists', item: `${SITE_URL}/artists/` },
    ],
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs text-[#9CA3AF] tracking-wider uppercase font-mono">
            <Link href="/" className="hover:text-white transition">Home</Link> &gt;{' '}
            <span className="text-[#F5C542]">RESIDENT ARTISTS</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LICENSED QUEENSLAND TALENT</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            MEET OUR RESIDENT ARTISTS
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            Dedicated to pristine hygiene, custom design, and lifetime artistry at {SITE.name} in Bundaberg QLD and mobile Australia-wide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTISTS.map((artist) => (
            <div
              key={artist.id}
              className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl transition duration-300 group"
            >
              <Link href={`/artists/${artist.slug}/`} className="relative h-80 bg-black block overflow-hidden">
                <Image
                  src={artist.image}
                  alt={`${artist.name} - ${artist.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-white/10 text-[#F5C542] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  QLD Licensed
                </span>
              </Link>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div>
                    <h2 className="text-2xl font-bold text-white font-serif">
                      <Link href={`/artists/${artist.slug}/`} className="hover:text-[#F5C542] transition">
                        {artist.name}
                      </Link>
                    </h2>
                    <span className="text-[#F5C542] text-xs font-semibold block mt-1">{artist.role}</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs leading-relaxed">{artist.bio}</p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {artist.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="bg-[#0B0C10] border border-white/10 text-zinc-300 text-[10px] px-2.5 py-1 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                  <Link
                    href={`/artists/${artist.slug}/`}
                    className="w-full text-center bg-black/60 hover:bg-white/10 text-white border border-white/10 font-bold py-3 rounded-xl text-xs uppercase tracking-widest transition flex items-center justify-center gap-1.5"
                  >
                    <span>View Full Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F5C542]" />
                  </Link>
                  <Link
                    href={`/booking/?artist=${artist.slug}`}
                    className="w-full text-center bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book with {artist.name.split(' ')[0]}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F5C542] shrink-0" />
            <span>Strictly appointment-only · $300 AUD deposit locks your session with your chosen artist.</span>
          </div>
          <Link
            href="/booking/"
            className="shrink-0 text-[#F5C542] font-bold uppercase tracking-wider hover:text-white transition"
          >
            Request Appointment &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
