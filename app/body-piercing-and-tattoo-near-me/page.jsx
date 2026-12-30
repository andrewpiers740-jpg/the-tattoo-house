import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import Image from 'next/image';
import { TATTOO_STYLES, PIERCING_DETAILED_SERVICES, SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';
import { ArrowRight, Sparkles, ShieldCheck, Calendar, Clock, MapPin } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Body Piercing and Tattoo Near Me | The Tattoo House',
  description:
    'Book body piercing and tattoo near me at one Bundaberg address. See 14 tattoo styles, piercing prices and mobile appointments across Australia.',
  path: '/body-piercing-and-tattoo-near-me/',
  image: '/images/og-studio.jpg',
});

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      {/* Header Band */}
      <section className="border-b border-white/[0.08] relative isolate overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
        <PageBackdrop src="/images/body-piercing-and-tattoo-near-me-ink-bottles.webp" alt="Bottles of tattoo ink, for anyone looking for body piercing and tattoo near me" fill />
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ARCHIVAL BODY ART & SURGICAL STERILITY</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            Body Piercing and Tattoo Near Me in Bundaberg
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">Choose from fine line, realism, Japanese and more, or see ear, nose and body piercing. Both are done at one Bundaberg studio, strictly by appointment.</p>
        </div>
      </section>

      {/* Two Big Category Gateways */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Gateway 1: Tattoo Services */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-2xl overflow-hidden flex flex-col justify-between transition duration-300 shadow-2xl group">
            <Link href="/tattoo-near-me/" tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9] w-full overflow-hidden bg-black">
              <Image
                src="/images/tattoo-moonlit-realism-sleeve.webp"
                alt="Full black and grey realism sleeve with a woman and the moon"
                sizes="(max-width: 768px) 100vw, 50vw"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/50 to-transparent" />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 text-[#F5C542] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded">
                14 Dedicated Styles
              </div>
            </Link>

            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition">
                  <Link href="/tattoo-near-me/">TATTOO SERVICES</Link>
                </h2>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Fine line, realism, Japanese Irezumi, traditional, illustrative, portraits, microrealism, color, cover-ups, and bespoke custom design. Reviewed directly by our senior resident artists within 24–48 hours.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-zinc-400">
                  <span>· Realism</span>
                  <span>· Fine Line</span>
                  <span>· Japanese</span>
                  <span>· Traditional</span>
                  <span>· Cover-Ups</span>
                  <span>· Custom Design</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <Link
                  href="/tattoo-near-me/"
                  className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-lg text-xs uppercase tracking-wider transition shadow"
                >
                  <span>BROWSE TATTOO STYLES</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-tattoo-studio-near-me/"
                  className="text-xs text-zinc-400 hover:text-white uppercase tracking-wider"
                >
                  Book Session
                </Link>
              </div>
            </div>
          </div>

          {/* Gateway 2: Piercing Services */}
          <div className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/60 rounded-2xl overflow-hidden flex flex-col justify-between transition duration-300 shadow-2xl group">
            <Link href="/piercing-studio-near-me/" tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9] w-full overflow-hidden bg-black">
              <Image
                src="/images/piercing-ear-bands.webp"
                alt="Ear with silver bands, a lobe stud and a fine chain"
                sizes="(max-width: 768px) 100vw, 50vw"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#12141A] via-[#12141A]/50 to-transparent" />
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 text-[#F5C542] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded">
                Titanium Upgrades Available
              </div>
            </Link>

            <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition">
                  <Link href="/piercing-studio-near-me/">PIERCING SERVICES</Link>
                </h2>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Ear lobes, cartilage, conch, daith, tragus, industrial, septum, nostril, navel, and microdermal piercings executed with single-use tri-bevel hollow needles and surgical steel jewellery, with titanium upgrades available. Zero blunt piercing guns.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] text-zinc-400">
                  <span>· Ear Lobe</span>
                  <span>· Helix</span>
                  <span>· Conch</span>
                  <span>· Daith</span>
                  <span>· Septum</span>
                  <span>· Nostril</span>
                  <span>· Curation</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <Link
                  href="/piercing-studio-near-me/"
                  className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-lg text-xs uppercase tracking-wider transition shadow"
                >
                  <span>EXPLORE PIERCINGS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-tattoo-studio-near-me/"
                  className="text-xs text-zinc-400 hover:text-white uppercase tracking-wider"
                >
                  Book Piercing
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Style Roster Grid */}
        <div className="mt-20 space-y-8">
          <div className="border-b border-white/[0.08] pb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold uppercase font-serif tracking-wide text-white">
              ALL SPECIALTY TATTOO DISCIPLINES
            </h3>
            <Link
              href="/tattoo-near-me/"
              className="text-xs font-bold text-[#F5C542] hover:text-white uppercase tracking-wider flex items-center gap-1"
            >
              <span>View Full Style Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {TATTOO_STYLES.map((style) => (
              <Link
                key={style.id}
                href={`/services/${style.slug}/`}
                className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542] p-4 rounded-xl transition group flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] text-[#F5C542] font-mono uppercase tracking-wider">
                    From ${style.priceFrom} AUD
                  </span>
                  <h4 className="text-sm font-bold uppercase font-serif text-white group-hover:text-[#F5C542] transition pt-1">
                    {style.name}
                  </h4>
                </div>
                <span className="text-[11px] text-zinc-400 flex items-center gap-1 group-hover:text-white">
                  <span>Explore Style</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <PageGuide path="/body-piercing-and-tattoo-near-me/" />
      <FaqSection breadcrumb="Services" path="/body-piercing-and-tattoo-near-me/" {...PAGE_FAQS['/body-piercing-and-tattoo-near-me/']} />
    </div>
  );
}
