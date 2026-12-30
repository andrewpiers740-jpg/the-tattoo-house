import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { MapPin, Phone, Mail, Star, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050608] text-zinc-400 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <div className="space-y-4">
          <h3 className="text-[#F5C542] font-bold text-lg font-serif">{SITE.name}</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Bundaberg&apos;s premier appointment-only tattoo &amp; piercing studio, plus exclusive mobile artist tour dates Australia-wide.
          </p>
          <p className="text-xs text-[#F5C542] font-semibold">Strictly Appointment Only</p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs mb-4 uppercase tracking-widest font-serif">Services &amp; Booking</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/tattoo-near-me/" className="hover:text-[#F5C542] transition">Tattoo Services</Link></li>
            <li><Link href="/piercing-studio-near-me/" className="hover:text-[#F5C542] transition">Piercing Services</Link></li>
            <li><Link href="/tattoo-artists-near-me/" className="hover:text-[#F5C542] transition">Resident Artists</Link></li>
            <li><Link href="/book-tattoo-studio-near-me/" className="hover:text-[#F5C542] transition">Book Appointment</Link></li>
            <li><Link href="/flash-tattoo/" className="hover:text-[#F5C542] transition">Flash Days</Link></li>
            <li><Link href="/mobile-tattoo-artist-near-me/" className="hover:text-[#F5C542] transition">Mobile Tour Dates</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs mb-4 uppercase tracking-widest font-serif">Client Support</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/about-the-tattoo-house/" className="hover:text-[#F5C542] transition">The Studio (About Us)</Link></li>
            <li><Link href="/your-first-tattoo/" className="hover:text-[#F5C542] transition">Your First Tattoo Guide</Link></li>
            <li><Link href="/preparing-for-a-tattoo/" className="hover:text-[#F5C542] transition">Preparing for Your Appointment</Link></li>
            <li><Link href="/tattoo-aftercare/" className="hover:text-[#F5C542] transition">Aftercare &amp; Healing Guide</Link></li>
            <li><Link href="/faq-how-much-do-tattoos-cost/" className="hover:text-[#F5C542] transition">Frequently Asked Questions</Link></li>
            <li><Link href="/tattoo-ideas-and-meanings/" className="hover:text-[#F5C542] transition">Editorial Blog</Link></li>
            <li><Link href="/tattoo-voucher/" className="hover:text-[#F5C542] transition">Digital Gift Vouchers</Link></li>
            <li><Link href="/refund-policy/" className="hover:text-[#F5C542] transition">Refund &amp; Cancellation Policy</Link></li>
            <li><Link href="/contact-tattoo-shop-bundaberg/" className="hover:text-[#F5C542] transition">Contact Us</Link></li>
            <li><Link href="/admin/" className="hover:text-zinc-600 transition">Staff Admin Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs mb-4 uppercase tracking-widest font-serif">Studio Location &amp; ABN</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#F5C542] shrink-0" />
              <span>{SITE.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F5C542] shrink-0" />
              <span>{SITE.email}</span>
            </li>
            <li className="pt-2 border-t border-white/5">
              <span className="text-zinc-500 block mb-1">ABN Registration:</span>
              <a 
                href={SITE.abnUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5C542] hover:underline font-mono font-bold"
              >
                ABN: {SITE.abn} (ABR Registry)
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Merchant Rating & Policy Trust Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-[#12141A] border border-white/10 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-zinc-200">
            <Star className="w-4 h-4 text-[#00B67A] fill-[#00B67A] shrink-0" />
            <span>
              <strong className="text-white font-bold">{SITE.rating} / 5</strong> Merchant Rating ({SITE.reviewCount}+ Reviews on Trustpilot)
            </span>
          </div>
          <Link
            href="/refund-policy/"
            className="inline-flex items-center gap-1.5 text-[#F5C542] hover:text-white font-semibold transition"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Refund &amp; Cancellation Policy</span>
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500">
        <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved. ABN: <a href={SITE.abnUrl} target="_blank" rel="noopener noreferrer" className="text-[#F5C542] hover:underline font-mono">{SITE.abn}</a>.</p>
        <div className="flex flex-wrap justify-center gap-6 mt-4 sm:mt-0 font-medium">
          <Link href="/refund-policy/" className="hover:text-white transition">Refund Policy</Link>
          <Link href="/privacy/" className="hover:text-white transition">Privacy Policy</Link>
          <Link href="/terms/" className="hover:text-white transition">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
