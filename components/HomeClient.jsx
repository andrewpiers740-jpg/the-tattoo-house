'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE, ARTISTS, SERVICES, WORK_GALLERY } from '@/src/config/site';
import TrustpilotBadge from '@/components/TrustpilotBadge';
import TrustpilotModal from '@/components/TrustpilotModal';
import TrustpilotSlider from '@/components/TrustpilotSlider';
import { Calendar, ShieldCheck, Sparkles, MapPin, Phone, Mail, Clock, Navigation, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 py-20 lg:py-32">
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
            BUNDABERG&apos;S PREMIER <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#F5C542] to-amber-600">
              APPOINTMENT-ONLY TATTOO & PIERCING
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-[#9CA3AF] text-base sm:text-lg leading-relaxed font-sans">
            Exquisite custom tattoo artistry and professional body piercing in Bundaberg QLD, plus exclusive mobile artist tour dates Australia-wide. Strictly by appointment.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link 
              href="/booking/"
              className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition shadow-xl shadow-[#F5C542]/20 flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment ($300 Deposit)</span>
            </Link>
            <Link 
              href="/work/"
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
          <Link href="/work/" className="text-[#F5C542] hover:underline text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            View All Work &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORK_GALLERY.slice(0, 3).map(item => (
            <div key={item.id} className="bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden group hover:border-[#F5C542]/50 transition duration-300">
              <div className="relative h-72 bg-black overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500" 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[#F5C542] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-white font-serif">{item.title}</h3>
                <span className="text-xs text-[#F5C542] font-medium block mt-1">Artist: {item.artist}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Expert Craftsmanship — Tattoo & Piercing Services */}
      <section className="py-20 bg-[#0B0C10] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">Expert Craftsmanship</span>
              <h2 className="text-3xl font-bold mt-1 font-serif uppercase">Tattoo & Piercing Services</h2>
            </div>
            <div className="flex gap-4">
              <Link href="/tattoo-services/" className="text-[#F5C542] hover:underline text-xs font-bold uppercase tracking-wider">
                Tattoos &rarr;
              </Link>
              <Link href="/piercing-services/" className="text-[#F5C542] hover:underline text-xs font-bold uppercase tracking-wider">
                Piercings &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((serv, i) => (
              <div key={i} className="bg-[#12141A] border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#F5C542]/40 transition duration-300">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] bg-[#F5C542]/15 text-[#F5C542] font-bold px-2.5 py-0.5 rounded uppercase">{serv.category || 'Tattoo'}</span>
                    <span className="text-[#F5C542] font-bold text-xs">From ${serv.priceFrom} AUD</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-serif">{serv.name}</h3>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4">{serv.desc}</p>
                </div>
                <Link 
                  href={`/booking/?service=${encodeURIComponent(serv.name)}`}
                  className="text-[#F5C542] hover:underline text-xs font-bold flex items-center gap-1 mt-2 uppercase tracking-wider"
                >
                  Book Session &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. World Class Talent — Meet Our Resident Artists */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">World Class Talent</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1 font-serif uppercase">Meet Our Resident Artists</h2>
          <p className="text-[#9CA3AF] text-sm mt-3">Specialising in fine line, realism, Japanese, traditional, and professional body piercing.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTISTS.map(artist => (
            <div key={artist.id} className="bg-[#12141A] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#F5C542]/40 transition duration-300">
              <Link href={`/artists/${artist.slug}/`} className="relative h-72 bg-black block group">
                <Image 
                  src={artist.image} 
                  alt={artist.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-500" 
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
                  href={`/booking/?artist=${artist.slug}`}
                  className="w-full text-center bg-white hover:bg-[#F5C542] text-black font-extrabold py-3 rounded-xl text-xs uppercase tracking-widest transition"
                >
                  Book with {artist.name.split(' ')[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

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
              Located in the heart of Bundaberg at 75 Bourbong St. Strictly appointment-only with hospital-grade sterility, plus mobile touring Australia-wide.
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
                      href={`https://wa.me/${SITE.whatsapp}`}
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
                  href="/booking/"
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
