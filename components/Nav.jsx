'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { SITE, ARTISTS } from '@/src/config/site';

// One list drives both the desktop bar and the mobile menu, so they always match.
const MENU = [
  {
    label: 'Services',
    items: [
      { label: 'Tattoo Services', href: '/tattoo-near-me/' },
      { label: 'Piercing Services', href: '/piercing-studio-near-me/' },
    ],
  },
  {
    label: 'Artists',
    items: [
      ...ARTISTS.map((a) => ({ label: a.name, href: `/artists/${a.slug}/` })),
      { label: 'All Artists →', href: '/tattoo-artists-near-me/', accent: true },
    ],
  },
  { label: 'Gift Vouchers', href: '/tattoo-voucher/' },
  { label: 'The Studio', href: '/about-the-tattoo-house/' },
  { label: 'FAQs', href: '/faq-how-much-do-tattoos-cost/' },
  {
    label: 'Guides & Aftercare',
    items: [
      { label: 'Aftercare Guide', href: '/tattoo-aftercare/' },
      { label: 'Preparing for Your Appointment', href: '/preparing-for-a-tattoo/' },
      { label: 'Your First Tattoo Guide', href: '/your-first-tattoo/' },
      { label: 'Refund & Cancellation Policy', href: '/refund-policy/', accent: true },
    ],
  },
  { label: 'Editorial Blog', href: '/tattoo-ideas-and-meanings/' },
  { label: 'Contact Us', href: '/contact-tattoo-shop-bundaberg/' },
];

const PHONE_HREF = `tel:${SITE.phone.replace(/\s+/g, '')}`;

function DesktopDropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const panelId = `nav-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;

  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== 'Escape') return;
        setOpen(false);
        e.currentTarget.querySelector('button')?.focus();
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        // A mouse has already opened the panel by hovering, so only keyboard and touch toggle it.
        onClick={(e) => setOpen(e.nativeEvent.pointerType === 'mouse' ? true : !open)}
        className="flex items-center gap-1 h-12 uppercase hover:text-[#F5C542] transition whitespace-nowrap"
      >
        <span>{label}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <ul
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 min-w-56 bg-[#12141A] border border-white/10 rounded-b-xl shadow-2xl py-2"
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2.5 whitespace-nowrap hover:text-black hover:bg-[#F5C542] transition ${item.accent ? 'text-[#F5C542] font-bold' : 'text-zinc-300'}`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#000000] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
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

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={PHONE_HREF}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-[#F5C542] transition whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5C542]" />
            <span>{SITE.phone}</span>
          </a>

          <Link
            href="/book-tattoo-studio-near-me/"
            className="bg-white text-black px-5 py-3 text-xs font-semibold tracking-widest uppercase hover:bg-[#F5C542] transition-colors whitespace-nowrap shadow-md"
          >
            Book Your Session
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-zinc-300 hover:text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop navigation bar, below the logo and phone number */}
      <nav aria-label="Main" className="hidden lg:block border-t border-white/10 bg-[#0B0C10]">
        <ul className="max-w-7xl mx-auto px-8 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.12em]">
          {MENU.map((entry) =>
            entry.items ? (
              <DesktopDropdown key={entry.label} label={entry.label} items={entry.items} />
            ) : (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className="flex items-center h-12 hover:text-[#F5C542] transition whitespace-nowrap"
                >
                  {entry.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#000000] border-b border-white/10 px-6 py-6 space-y-4 text-xs font-bold uppercase tracking-widest max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {MENU.map((entry) =>
            entry.items ? (
              <div key={entry.label} className="space-y-2 pb-3 border-b border-white/10">
                <span className="text-zinc-400 text-[10px] block">{entry.label}</span>
                {entry.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className={`block pl-3 py-1 ${item.accent ? 'text-[#F5C542] hover:text-white' : 'text-zinc-300 hover:text-[#F5C542]'}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={entry.href}
                href={entry.href}
                onClick={closeMobile}
                className="block py-2 text-zinc-300 hover:text-[#F5C542]"
              >
                {entry.label}
              </Link>
            )
          )}

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a href={PHONE_HREF} className="flex items-center gap-2 text-zinc-300 text-xs py-2">
              <Phone className="w-4 h-4 text-[#F5C542]" />
              <span>{SITE.phone}</span>
            </a>
            <Link
              onClick={closeMobile}
              href="/book-tattoo-studio-near-me/"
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
