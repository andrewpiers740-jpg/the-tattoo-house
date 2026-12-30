import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, ARTISTS } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Calendar, Sparkles, Award, CheckCircle2, AlertTriangle, FileText, ArrowRight, Shield } from 'lucide-react';
import TrustpilotBadge from '@/components/TrustpilotBadge';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'The Tattoo House | Trusted Bundaberg Studio & Artists',
  description:
    'The Tattoo House opened in Bundaberg in 2022. Meet the licensed artists behind our private, appointment-only tattoo and piercing studio, and book.',
  path: '/about-the-tattoo-house/',
  image: '/images/og-studio.jpg',
});

export default function AboutStudioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "The Studio", "item": `${SITE_URL}/about-the-tattoo-house/` }
        ]
      },
      {
        "@type": "AboutPage",
        "name": "About The Tattoo House Studio & Mobile Services",
        "url": `${SITE_URL}/about-the-tattoo-house/`,
        "description": "Comprehensive background on The Tattoo House, our founding history, licensed Queensland artists, infection control protocols, and Queensland age verification laws.",
        "mainEntity": {
          "@type": "Organization",
          "name": SITE.name,
          "foundingDate": "2022-03-17",
          "telephone": SITE.phone,
          "email": SITE.email,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "75 Bourbong St",
            "addressLocality": "Bundaberg",
            "addressRegion": "QLD",
            "postalCode": "4670",
            "addressCountry": "Australia"
          },
          "founder": {
            "@type": "Person",
            "name": "Sami Grace Atkins"
          },
          "employee": ARTISTS.map(a => ({
            "@type": "Person",
            "name": a.name,
            "jobTitle": a.role
          }))
        }
      }
    ]
  };

  return (
    <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <PageBackdrop src="/images/the-tattoo-house-artist-at-work-wide.webp" alt="Artist at work inside The Tattoo House in Bundaberg" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Hero & Entity Statement */}
        <section className="text-center max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2 text-xs text-[#9CA3AF] tracking-wider uppercase font-mono">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span className="text-zinc-600">&gt;</span>
            <span className="text-[#F5C542]">THE STUDIO &amp; BRAND STORY</span>
          </div>

          <div className="inline-flex items-center gap-2 bg-[#12141A] border border-[#F5C542]/30 px-4 py-2 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-widest shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ESTABLISHED MARCH 17, 2022 · BUNDABERG QLD</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            The Tattoo House: A Private Bundaberg Studio
          </h1>

          <p className="text-[#9CA3AF] text-sm sm:text-base lg:text-lg leading-relaxed max-w-3xl mx-auto font-light">
            Founded on March 17, 2022 at 75 Bourbong St, Bundaberg QLD 4670, The Tattoo House was created with a clear, uncompromising mandate: elevate custom body art and body piercing into a refined, clinical, and completely appointment-only experience.
          </p>
        </section>

        {/* 1. Brand Story & Mission */}
        <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="border-b border-white/[0.08] pb-6 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">Our Foundation</span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              Brand Story, Mission &amp; Purpose-Built Studio
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
            <div className="space-y-4">
              <p>
                Before opening our doors at 75 Bourbong Street in central Bundaberg, our founders recognized a glaring gap in the tattoo and body modification industry. Traditional street shops were all too often chaotic, loud, rushed, and compromised by constant walk-in interruptions. Clients undergoing deeply meaningful, permanent, or intensive full-day sessions deserve quiet serenity, complete privacy, and undivided artist focus.
              </p>
              <p>
                From day one, The studio has operated strictly on an <strong className="text-white font-semibold">appointment-only model</strong>. When a client enters our private procedure suites, the space belongs entirely to them. There are no ringing registers, no crowded lobbies, and zero compromises on procedure pacing.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                Beyond our Bundaberg flagship, we pioneer an exclusive <strong className="text-white font-semibold">Australia-wide mobile touring program</strong>. Bringing the identical clinical infection control, autoclaved tooling, and certified single-use barriers to private suites, penthouses, and executive homes across Brisbane, the Gold Coast, Sydney, Melbourne, and regional centers.
              </p>
              <p>
                Whether crafting a whisper-delicate botanical micro-tattoo or embarking on a multi-session Japanese Irezumi backpiece, our artists believe tattooing is an intimate collaboration that should be held to hospital-grade hygienic standards and museum-grade aesthetic rigor.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Professional & Licensed Artists */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">Resident Artists</span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white">
              LICENSED QUEENSLAND ARTISTS
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Each of our artists holds full Queensland tattooist licensing and current infection control certifications. Meet the master craftsmen behind our reputation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTISTS.map((artist) => (
              <div key={artist.id} className="bg-[#12141A] border border-white/[0.08] hover:border-[#F5C542]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl transition duration-300 group">
                <Link href={`/artists/${artist.slug}/`} className="relative h-72 sm:h-80 bg-black block">
                  <Image 
                    src={artist.image} 
                    alt={artist.imageAlt} 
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
                      <h3 className="text-xl font-bold text-white font-serif tracking-wide">
                        <Link href={`/artists/${artist.slug}/`} className="hover:text-[#F5C542] transition">
                          {artist.name}
                        </Link>
                      </h3>
                      <span className="text-[#F5C542] text-xs font-semibold block mt-0.5">{artist.role}</span>
                    </div>
                    <p className="text-xs text-[#9CA3AF] leading-relaxed">{artist.bio}</p>
                    
                    <div className="pt-2">
                      <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1.5">Key Disciplines</span>
                      <div className="flex flex-wrap gap-1.5">
                        {artist.specialties.map((spec, i) => (
                          <span key={i} className="bg-[#0B0C10] border border-white/10 text-zinc-300 text-[10px] px-2.5 py-1 rounded">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                    <Link 
                      href={`/artists/${artist.slug}/`}
                      className="w-full text-center bg-black/60 hover:bg-white/10 text-white border border-white/10 font-bold py-2.5 rounded-xl text-[11px] uppercase tracking-widest transition flex items-center justify-center gap-1.5"
                    >
                      <span>View Artist Profile</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5C542]" />
                    </Link>
                    <Link 
                      href={`/book-tattoo-studio-near-me/?artist=${artist.slug}`}
                      className="w-full text-center bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition flex items-center justify-center gap-1.5 shadow"
                    >
                      <span>Book with {artist.name.split(' ')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Hospital-Grade Hygiene Highlight */}
          <div className="bg-[#0B0C10] border border-white/[0.08] rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#F5C542] mx-auto" />
              <h4 className="text-xs font-bold uppercase font-serif text-white">Class-B Autoclave Sterilisation</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">Medical vacuum sterilisation with automated spore testing on every cycle.</p>
            </div>
            <div className="space-y-2">
              <Award className="w-6 h-6 text-[#F5C542] mx-auto" />
              <h4 className="text-xs font-bold uppercase font-serif text-white">Single-Use Needle Cartridges</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">Opened and discarded in your direct presence. 100% sterile barrier film wraps.</p>
            </div>
            <div className="space-y-2">
              <CheckCircle2 className="w-6 h-6 text-[#00B67A] mx-auto" />
              <h4 className="text-xs font-bold uppercase font-serif text-white">Certified Vegan Pigments</h4>
              <p className="text-[11px] text-zinc-400 leading-relaxed">Gamma-ray irradiated, pure, heavy-metal-compliant pigments tested for safety.</p>
            </div>
          </div>
        </section>

        {/* 3. Age & ID Requirements Section (Queensland Law) */}
        <section className="bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="border-b border-white/[0.08] pb-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C542]">
              <AlertTriangle className="w-4 h-4" />
              <span>LEGAL COMPLIANCE &amp; CLIENT SAFETY</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              Age &amp; Photo ID Requirements (Queensland Law)
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Our studio complies strictly with the <em className="text-white">Summary Offences Act 2005 (QLD)</em> and Queensland Health public health regulations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {/* Tattoo Age Law Box */}
            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 font-bold flex items-center justify-center font-mono text-base">
                  18+
                </span>
                <div>
                  <h3 className="text-base font-bold uppercase font-serif text-white">
                    Tattooing: Strictly 18 Years &amp; Older
                  </h3>
                  <span className="text-[10px] text-zinc-500 font-mono">No exceptions under any circumstances</span>
                </div>
              </div>
              <p>
                Under Section 19 of the Queensland <em className="text-white">Summary Offences Act</em>, it is a criminal offence to tattoo a minor. <strong className="text-white font-semibold">Minors under the age of 18 cannot be tattooed in Queensland even with written or in-person parental consent.</strong>
              </p>
              <p>
                Every client booking a tattoo session must present an authentic, unexpired <strong className="text-white font-semibold">government-issued photographic ID</strong> upon arrival (such as an Australian Driver&apos;s Licence, Proof of Age Card, or International Passport). If valid photo ID cannot be verified, the appointment cannot proceed and deposits will not be refunded.
              </p>
            </div>

            {/* Piercing Age Policy Box */}
            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#F5C542]/15 border border-[#F5C542]/40 text-[#F5C542] font-bold flex items-center justify-center font-mono text-base">
                  ID
                </span>
                <div>
                  <h3 className="text-base font-bold uppercase font-serif text-white">
                    Piercing Age Policy &amp; Parental Consent
                  </h3>
                  <span className="text-[10px] text-zinc-500 font-mono">Photo identification mandatory for all ages</span>
                </div>
              </div>
              <p>
                For adult clients (18+), government-issued photo ID is required for all piercing procedures.
              </p>
              <p>
                For eligible minor piercings (such as standard ear lobes or selected cartilage for youth aged 16+), <strong className="text-white font-semibold">a parent or legal court-appointed guardian must be physically present in the studio suite</strong>. Both the minor and parent/guardian must present matching photographic identification and legal Medicare or birth certificate documentation to verify the familial relationship before written consent is executed. Intimate body piercings are strictly restricted to adults aged 18 and older.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Milestones, Booking Standards & Mobile Coverage */}
        <section className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-8 sm:p-12 shadow-2xl space-y-8">
          <div className="border-b border-white/[0.08] pb-6 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">Booking Protocols</span>
            <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif text-white tracking-wide">
              Milestones, Booking Standards &amp; Payment Options
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Everything you need to know about locking in your session with our artists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 space-y-3">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">Standard Deposit</span>
              <h3 className="text-base font-bold uppercase font-serif text-white">$300 AUD Deposit</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                A non-refundable $300 AUD deposit is required to lock confirmed dates on our calendar. Fully credited toward your final session balance.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 space-y-3">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">Direct Review</span>
              <h3 className="text-base font-bold uppercase font-serif text-white">24–48h Brief Review</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Resident artists Sami Grace, Mikaela, and Shannon personally review design briefs, placement requests, and reference imagery within 48 hours.
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 space-y-3">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">Payment Flexibility</span>
              <h3 className="text-base font-bold uppercase font-serif text-white">Bank, PayID &amp; Crypto</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We accept OSKO Bank Transfer, PayID, and cryptocurrency (enjoy a 10% discount when paying via crypto; use code <span className="text-[#F5C542] font-mono">newbie</span> for 5% off first sessions).
              </p>
            </div>

            <div className="bg-[#0B0C10] border border-white/[0.08] rounded-xl p-6 space-y-3">
              <span className="text-[10px] font-mono text-[#F5C542] uppercase tracking-wider block">Nationwide Reach</span>
              <h3 className="text-base font-bold uppercase font-serif text-white">Mobile Australia-Wide</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Serving Brisbane, Gold Coast, Sydney, Melbourne, and regional locations with fully equipped portable sterile setups quoted per destination.
              </p>
            </div>
          </div>

          {/* CTA Row */}
          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <p className="text-sm font-bold text-white font-serif uppercase">Ready to discuss your custom project?</p>
              <p className="text-xs text-zinc-400">Lock your date with Sami Grace, Mikaela, or Shannon today.</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/contact-tattoo-shop-bundaberg/"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition"
              >
                Contact Studio
              </Link>
              <Link
                href="/book-tattoo-studio-near-me/"
                className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-1.5"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

      </div>
      <PageGuide path="/about-the-tattoo-house/" />
      <FaqSection path="/about-the-tattoo-house/" {...PAGE_FAQS['/about-the-tattoo-house/']} />
    </div>
  );
}
