'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { SITE, ARTISTS } from '@/src/config/site';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [artistsDropdown, setArtistsDropdown] = useState(false);
  const [aftercareDropdown, setAftercareDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#000000] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#F5C542]/50">
            <Image 
              src={SITE.logo} 
              alt={SITE.name} 
              fill 
              sizes="44px"
              className="object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-bold tracking-widest text-sm uppercase text-white font-serif hidden sm:inline">
            THE TATTOO HOUSE
          </span>
        </Link>

        {/* Center Navigation Links (Single-row minimal layout) */}
        <nav className="hidden xl:flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.12em]">
          
          {/* Services Dropdown */}
          <div 
            className="relative py-8"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#F5C542] transition whitespace-nowrap">
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {servicesDropdown && (
              <div className="absolute top-18 left-0 w-52 bg-[#12141A] border border-white/10 rounded-xl shadow-2xl py-2 space-y-1">
                <Link 
                  href="/tattoo-services/" 
                  onClick={() => setServicesDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                >
                  Tattoo Services
                </Link>
                <Link 
                  href="/piercing-services/" 
                  onClick={() => setServicesDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                >
                  Piercing Services
                </Link>
              </div>
            )}
          </div>

          {/* Artists Dropdown */}
          <div 
            className="relative py-8"
            onMouseEnter={() => setArtistsDropdown(true)}
            onMouseLeave={() => setArtistsDropdown(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#F5C542] transition whitespace-nowrap">
              <span>Artists</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {artistsDropdown && (
              <div className="absolute top-18 left-0 w-60 bg-[#12141A] border border-white/10 rounded-xl shadow-2xl py-2 space-y-1">
                {ARTISTS.map(a => (
                  <Link 
                    key={a.id}
                    href={`/artists/${a.slug}/`}
                    onClick={() => setArtistsDropdown(false)}
                    className="block px-4 py-2 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                  >
                    {a.name}
                  </Link>
                ))}
                <div className="border-t border-white/10 my-1" />
                <Link 
                  href="/artists/" 
                  onClick={() => setArtistsDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-[#F5C542] font-bold hover:bg-[#F5C542] hover:text-black transition"
                >
                  All Artists →
                </Link>
              </div>
            )}
          </div>

          <Link href="/gift-cards/" className="hover:text-[#F5C542] transition whitespace-nowrap">Gift Vouchers</Link>
          <Link href="/about/" className="hover:text-[#F5C542] transition whitespace-nowrap">The Studio</Link>
          <Link href="/faq/" className="hover:text-[#F5C542] transition whitespace-nowrap">FAQs</Link>

          {/* Aftercare & Guides Dropdown */}
          <div
            className="relative py-8"
            onMouseEnter={() => setAftercareDropdown(true)}
            onMouseLeave={() => setAftercareDropdown(false)}
          >
            <button className="flex items-center gap-1 hover:text-[#F5C542] transition whitespace-nowrap">
              <span>Aftercare</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {aftercareDropdown && (
              <div className="absolute top-18 left-0 w-64 bg-[#12141A] border border-white/10 rounded-xl shadow-2xl py-2 space-y-1">
                <Link
                  href="/aftercare-guide/"
                  onClick={() => setAftercareDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                >
                  Aftercare Guide
                </Link>
                <Link
                  href="/preparing-for-your-appointment/"
                  onClick={() => setAftercareDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                >
                  Preparing for Your Appointment
                </Link>
                <Link
                  href="/your-first-tattoo/"
                  onClick={() => setAftercareDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-zinc-300 hover:text-black hover:bg-[#F5C542] transition"
                >
                  Your First Tattoo Guide
                </Link>
                <div className="border-t border-white/10 my-1" />
                <Link
                  href="/refund-policy/"
                  onClick={() => setAftercareDropdown(false)}
                  className="block px-4 py-2.5 text-xs text-[#F5C542] font-bold hover:bg-[#F5C542] hover:text-black transition"
                >
                  Refund &amp; Cancellation Policy
                </Link>
              </div>
            )}
          </div>

          <Link href="/blog/" className="hover:text-[#F5C542] transition whitespace-nowrap">Blog</Link>
        </nav>

        {/* Right Side: Phone + Book Button */}
        <div className="flex items-center gap-4 shrink-0">
          <a 
            href={`tel:${SITE.phone.replace(/\s+/g, '')}`} 
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-[#F5C542] transition whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>{SITE.phone}</span>
          </a>

          <Link 
            href="/booking/"
            className="bg-white text-black px-5 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-[#F5C542] transition-colors whitespace-nowrap shadow-md"
          >
            Book Your Session
          </Link>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden text-zinc-300 hover:text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#000000] border-b border-white/10 px-6 py-6 space-y-4 text-xs font-bold uppercase tracking-widest">
          <div className="space-y-2 pb-3 border-b border-white/10">
            <span className="text-zinc-500 text-[10px] block">Services</span>
            <Link onClick={() => setMobileMenuOpen(false)} href="/tattoo-services/" className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">Tattoo Services</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/piercing-services/" className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">Piercing Services</Link>
          </div>

          <div className="space-y-2 pb-3 border-b border-white/10">
            <span className="text-zinc-500 text-[10px] block">Artists</span>
            {ARTISTS.map(a => (
              <Link key={a.id} onClick={() => setMobileMenuOpen(false)} href={`/artists/${a.slug}/`} className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">{a.name}</Link>
            ))}
            <Link onClick={() => setMobileMenuOpen(false)} href="/artists/" className="block pl-3 text-[#F5C542] hover:text-white py-1">All Artists &rarr;</Link>
          </div>

          <Link onClick={() => setMobileMenuOpen(false)} href="/gift-cards/" className="block py-2 text-zinc-300 hover:text-[#F5C542]">Gift Vouchers</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/about/" className="block py-2 text-zinc-300 hover:text-[#F5C542]">The Studio</Link>
          <Link onClick={() => setMobileMenuOpen(false)} href="/faq/" className="block py-2 text-zinc-300 hover:text-[#F5C542]">FAQs</Link>
          <div className="space-y-2 py-2 border-y border-white/10">
            <span className="text-zinc-500 text-[10px] block">Guides &amp; Aftercare</span>
            <Link onClick={() => setMobileMenuOpen(false)} href="/aftercare-guide/" className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">Aftercare Guide</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/preparing-for-your-appointment/" className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">Preparing for Your Appointment</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/your-first-tattoo/" className="block pl-3 text-zinc-300 hover:text-[#F5C542] py-1">Your First Tattoo Guide</Link>
            <Link onClick={() => setMobileMenuOpen(false)} href="/refund-policy/" className="block pl-3 text-[#F5C542] hover:text-white py-1">Refund &amp; Cancellation Policy</Link>
          </div>
          <Link onClick={() => setMobileMenuOpen(false)} href="/blog/" className="block py-2 text-zinc-300 hover:text-[#F5C542]">Editorial Blog</Link>
          
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 text-zinc-300 text-xs py-2">
              <Phone className="w-4 h-4 text-[#F5C542]" />
              <span>{SITE.phone}</span>
            </a>
            <Link 
              onClick={() => setMobileMenuOpen(false)}
              href="/booking/"
              className="block w-full text-center bg-white text-black font-bold py-3.5 text-xs uppercase tracking-widest hover:bg-[#F5C542]"
            >
              Book Your Session
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
