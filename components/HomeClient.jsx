'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, ARTISTS } from '@/src/config/site';
import { customerWaLink } from '@/lib/whatsapp';
import TrustpilotBadge from '@/components/TrustpilotBadge';
import TrustpilotModal from '@/components/TrustpilotModal';
import TrustpilotSlider from '@/components/TrustpilotSlider';
import { Calendar, ShieldCheck, Sparkles, MapPin, Phone, Mail, Clock, Navigation, ArrowRight } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

function ServiceBlock({ title, services, allHref, allLabel }) {
  return (
    <div>
      <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
        <h3 className="text-2xl font-bold font-serif uppercase">
          <Link href={allHref} className="hover:text-[#F5C542] transition">{title}</Link>
        </h3>
        <Link href={allHref} className="text-[#F5C542] hover:underline text-xs font-bold uppercase tracking-wider">
          {allLabel} &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((serv) => (
          <div key={serv.href} className="bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#F5C542]/40 transition duration-300">
            <Link href={serv.href} tabIndex={-1} aria-hidden="true" className="relative h-60 bg-black block overflow-hidden group">
              <Image
                src={serv.image}
                alt={serv.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition duration-500"
              />
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] bg-[#F5C542]/15 text-[#F5C542] font-bold px-2.5 py-0.5 rounded uppercase">{serv.category}</span>
                <span className="text-[#F5C542] font-bold text-xs">From ${serv.priceFrom} AUD</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2 font-serif">
                <Link href={serv.href} className="hover:text-[#F5C542] transition">{serv.name}</Link>
              </h4>
              <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4">{serv.desc}</p>
              <Link
                href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(serv.name)}`}
                className="text-[#F5C542] hover:underline text-xs font-bold mt-auto uppercase tracking-wider"
              >
                Book Session &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href={allHref}
          className="inline-flex items-center gap-2 border border-[#F5C542] text-[#F5C542] hover:bg-[#F5C542] hover:text-black font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition"
        >
          <span>{allLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

const priceOf = (services, slug) => services.find((s) => s.href === `/services/${slug}/`).priceFrom;

function NearMeGuide({ tattooServices, piercingServices }) {
  const cards = [
    {
      title: 'Which tattoo artists near me suit my style?',
      text: 'Start with healed work in the style you want. Sami Grace Atkins covers fine line and black and grey realism, Mikaela Atkins colour realism and Japanese fusion, and Shannon Cooney American traditional, blackwork and cover-ups.',
      href: '/tattoo-artists-near-me/',
      link: 'Compare our artists',
    },
    {
      title: 'What does a tattoo shop near me charge?',
      text: `Tattoo shops price by size, detail and time. Our fine line tattoos start from $${priceOf(tattooServices, 'fine-line-tattoos')}, traditional from $${priceOf(tattooServices, 'american-traditional-tattoo-artists')} and custom designs from $${priceOf(tattooServices, 'custom-tattoo-artist')}. A $300 deposit secures your appointment and comes off the final price.`,
      href: '/tattoo-near-me/',
      link: 'See tattoo prices',
    },
    {
      title: 'Can I find body piercing and tattoo near me together?',
      text: `Yes, if you are in or around Bundaberg. We do ear, nose, navel and other body piercings at the same address, with ear lobes from $${priceOf(piercingServices, 'ear-lobe-piercing')}. Eligible minors need a parent or guardian there in person with ID.`,
      href: '/piercing-studio-near-me/',
      link: 'See piercing prices',
    },
    {
      title: 'What if there are no tattoo places close to me?',
      text: 'Our mobile tattoo and piercing service travels Australia-wide by appointment. Tell us where you are and what you have in mind, and we will quote the travel for your booking before you commit.',
      href: '/mobile-tattoo-artist/',
      link: 'Ask about mobile bookings',
    },
  ];

  return (
    <section className="py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">Choosing a Studio</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1 font-serif uppercase">How Do I Choose Between Tattoo Shops Near Me?</h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed mt-4">
            To compare tattoo shops near me, check four things: finished work in your style, clear prices, hygiene and genuine reviews. The best tattoo shops near me are the ones that show healed work and explain the price first. If you are comparing Bundaberg tattoo shops, The Tattoo House is a tattoo and piercing studio at 75 Bourbong St, Bundaberg, rated 4.9 out of 5 from 425 reviews, and every session is booked by appointment.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div key={card.href} className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col hover:border-[#F5C542]/40 transition duration-300">
              <h3 className="text-lg font-bold text-white font-serif mb-3">{card.title}</h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed mb-5">{card.text}</p>
              <Link href={card.href} className="text-[#F5C542] hover:underline text-xs font-bold mt-auto uppercase tracking-wider">
                {card.link} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomeClient({ highlights, tattooServices, piercingServices }) {
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-white/10 py-20 lg:py-32">
        <PageBackdrop src="/images/tattoo-shops-near-me-artist-at-work.webp" alt="Artist tattooing in our Bundaberg studio, for anyone comparing tattoo shops near me" fill className="object-[50%_40%] opacity-45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,197,66,0.08)_0,transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          <div className="flex flex-wrap justify-center items-center gap-3">
            <TrustpilotBadge onClick={() => setReviewsModalOpen(true)} />
            <a 
              href={SITE.abnUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#12141A] border border-white/10 hover:border-[#F5C542]/50 px-4 py-2 rounded-full text-xs font-semibold text-zinc-300 transition shadow-lg"
            >
              <ShieldCheck className="w-4 h-4 text-[#F5C542]" />
              <span>ABN: {SITE.abn} (Verified ABR)</span>
            </a>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight font-serif uppercase">
            Tattoo Shops Near Me:{' '}
            <span className="block mt-3 text-2xl sm:text-4xl lg:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#F5C542] to-amber-600">
              Bundaberg&apos;s Appointment-Only Tattoo &amp; Piercing Studio
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-[#9CA3AF] text-base sm:text-lg leading-relaxed font-sans">
            Searching for tattoo shops near me? The Tattoo House is a Bundaberg tattoo studio for custom tattoos and professional body piercing, with mobile bookings Australia-wide. Strictly by appointment.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              href="/book-tattoo-studio-near-me/"
              className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition shadow-xl shadow-[#F5C542]/20 flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment ($300 Deposit)</span>
            </Link>
            <Link 
              href="/tattoo-studios-near-me/"
              className="bg-[#12141A] hover:bg-white/10 text-white border border-white/10 font-bold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-[#F5C542]" />
              <span>View Selected Work</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-12 border-t border-white/10 text-center">
            <div className="bg-[#12141A]/70 border border-white/10 p-4 rounded-xl">
              <span className="block text-2xl font-bold text-[#00B67A] font-serif">4.9 / 5</span>
              <span className="text-xs text-[#9CA3AF] uppercase">Trustpilot Score</span>
            </div>
            <div className="bg-[#12141A]/70 border border-white/10 p-4 rounded-xl">
              <span className="block text-2xl font-bold text-[#F5C542] font-serif">100%</span>
              <span className="text-xs text-[#9CA3AF] uppercase">Autoclave Sterile</span>
            </div>
            <div className="bg-[#12141A]/70 border border-white/10 p-4 rounded-xl">
              <span className="block text-2xl font-bold text-[#F5C542] font-serif">Strictly</span>
              <span className="text-xs text-[#9CA3AF] uppercase">Appointment Only</span>
            </div>
            <div className="bg-[#12141A]/70 border border-white/10 p-4 rounded-xl">
              <span className="block text-2xl font-bold text-[#F5C542] font-serif">Australia</span>
              <span className="text-xs text-[#9CA3AF] uppercase">Mobile Tours</span>
            </div>
          </div>

        </div>
      </section>

      {/* 1. Portfolio Highlights — Selected Masterpieces */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">Portfolio Highlights</span>
            <h2 className="text-3xl font-bold mt-1 font-serif uppercase">Selected Masterpieces</h2>
          </div>
          <Link href="/tattoo-studios-near-me/" className="text-[#F5C542] hover:underline text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            View All Work &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map(item => (
            <Link key={item.image} href={item.href} className="bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden group hover:border-[#F5C542]/50 transition duration-300 block">
              <div className="relative h-80 bg-black overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.alt} 
                  fill 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500" 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[#F5C542] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-white font-serif group-hover:text-[#F5C542] transition">{item.title}</h3>
                {item.artist && <span className="text-xs text-[#F5C542] font-medium block mt-1">Artist: {item.artist}</span>}
                {item.credit && <span className="text-xs text-zinc-400 block mt-1">Reference photo: {item.credit} / Unsplash</span>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Expert Craftsmanship — Tattoo & Piercing Services */}
      <section className="py-20 bg-[#0B0C10] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">Expert Craftsmanship</span>
            <h2 className="text-3xl font-bold mt-1 font-serif uppercase">Tattoo & Piercing Services</h2>
          </div>

          <div className="space-y-20">
            <ServiceBlock
              title="Tattoo Services"
              services={tattooServices}
              allHref="/tattoo-near-me/"
              allLabel="See All Tattoo Services"
            />
            <ServiceBlock
              title="Piercing Services"
              services={piercingServices}
              allHref="/piercing-studio-near-me/"
              allLabel="See All Piercing Services"
            />
          </div>
        </div>
      </section>

      {/* 3. World Class Talent — Meet Our Resident Artists */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">World Class Talent</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1 font-serif uppercase">Meet Our Bundaberg Tattoo Artists</h2>
          <p className="text-[#9CA3AF] text-sm mt-3">Specialising in fine line, realism, Japanese, traditional, and professional body piercing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTISTS.map(artist => (
            <div key={artist.id} className="bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#F5C542]/40 transition duration-300">
              <Link href={`/artists/${artist.slug}/`} className="relative h-96 bg-black block group overflow-hidden">
                <Image 
                  src={artist.image} 
                  alt={artist.imageAlt} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition duration-500" 
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white font-serif">
                    <Link href={`/artists/${artist.slug}/`} className="hover:text-[#F5C542] transition">
                      {artist.name}
                    </Link>
                  </h3>
                  <span className="text-[#F5C542] text-xs font-semibold block mb-2">{artist.role}</span>
                  <p className="text-[#9CA3AF] text-xs leading-relaxed mb-4">{artist.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {artist.specialties.map((spec, i) => (
                      <span key={i} className="bg-black/60 border border-white/10 text-zinc-300 text-[10px] px-2.5 py-1 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                <Link 
                  href={`/book-tattoo-studio-near-me/?artist=${artist.slug}`}
                  className="w-full text-center bg-white hover:bg-[#F5C542] text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition"
                >
                  Book with {artist.name.split(' ')[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NearMeGuide tattooServices={tattooServices} piercingServices={piercingServices} />

      {/* 4. Visit Our Bundaberg Studio (Live Google Maps Location Section) */}
      <section className="py-24 bg-[#000000] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
              <MapPin className="w-3.5 h-3.5" />
              <span>FLAGSHIP STUDIO &amp; MOBILE SERVICES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase font-serif tracking-tight text-white">
              VISIT OUR BUNDABERG STUDIO
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Looking for a tattoo studio near me in Bundaberg? You&apos;ll find us in the CBD at 75 Bourbong St. Strictly appointment-only with hospital-grade sterility, plus mobile touring Australia-wide.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Responsive Live Google Maps Embed */}
            <div className="lg:col-span-7 bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative min-h-[380px] lg:min-h-full">
              <iframe
                title="The Tattoo House Studio Location on Google Maps"
                src="https://maps.google.com/maps?q=75+Bourbong+St,+Bundaberg+QLD+4670,+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter invert-[0.92] hue-rotate-180 contrast-[1.1] grayscale-[0.2]"
              />
            </div>

            {/* Right: Side Info Card */}
            <div className="lg:col-span-5 bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xl">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                    Flagship Address
                  </span>
                  <div className="flex items-start gap-3 mt-2">
                    <MapPin className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-white font-serif">{SITE.address}</p>
                      <p className="text-xs text-zinc-400 mt-0.5">Central Bundaberg CBD, Queensland</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                      className="text-xs font-semibold text-white hover:text-[#F5C542] transition flex items-center gap-1.5 mt-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F5C542]" />
                      <span>{SITE.phone}</span>
                    </a>
                    <a
                      href={customerWaLink('Hi, I would like to ask about an appointment.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-zinc-400 hover:text-white transition block mt-0.5"
                    >
                      +61 489 980 653 (WhatsApp)
                    </a>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-xs font-semibold text-white hover:text-[#F5C542] transition flex items-center gap-1.5 mt-1 truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                      <span className="truncate">{SITE.email}</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                    Studio Hours (Appointments Only)
                  </span>
                  <div className="text-xs space-y-1 text-zinc-300">
                    <div className="flex justify-between">
                      <span>Mon, Tue, Thu, Fri:</span>
                      <span className="font-mono text-[#F5C542]">9:30 AM – 2:30 PM</span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>Wed, Sat, Sun:</span>
                      <span className="font-mono uppercase font-semibold">CLOSED</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0B0C10] border border-white/[0.06] rounded-xl p-4 text-xs text-zinc-400 space-y-1">
                  <span className="text-[#F5C542] font-bold block uppercase text-[10px] tracking-wider">
                    Appointment-Only Notice
                  </span>
                  <p className="leading-relaxed text-[11px]">
                    Strictly appointment-only — no walk-ins. Mobile tattoo &amp; piercing services available Australia-wide with quoted travel logistics.
                  </p>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row gap-3">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=75+Bourbong+St,+Bundaberg+QLD+4670,+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition flex items-center justify-center gap-2 border border-white/10"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Get Directions</span>
                </a>

                <Link
                  href="/book-tattoo-studio-near-me/"
                  className="flex-1 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold py-3 px-4 rounded-xl text-xs uppercase tracking-wider text-center transition shadow-lg flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Your Session</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trustpilot Reviews Block (Very Last Section Above the Footer) */}
      <TrustpilotSlider />

      {/* Trustpilot Modal triggered from Badge or Quick links */}
      <TrustpilotModal isOpen={reviewsModalOpen} onClose={() => setReviewsModalOpen(false)} />

    </div>
  );
}
