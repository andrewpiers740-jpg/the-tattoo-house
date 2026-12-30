import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';
import { MapPin, Truck, Calendar, ShieldCheck } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Mobile Tattoo Artist | Book Studio or Australia-Wide',
  description:
    'Book a mobile tattoo artist to visit your home, hotel or private suite anywhere in Australia, or visit our Bundaberg studio at 75 Bourbong St.',
  path: '/mobile-tattoo-artist/',
});

export default function StudioMobilePage() {
  return (
    <div className="relative isolate">
      <PageBackdrop src="/images/mobile-tattoo-artist-coastal-road.webp" alt="Coastal road, the kind of trip a mobile tattoo artist makes" />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-3">Mobile Tattoo Artist &amp; Bundaberg Studio</h1>
        <p className="text-zinc-400 text-sm">Book a visit to your home, hotel or private suite, or come to our Bundaberg flagship. Both are strictly by appointment.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center">
            <MapPin className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Bundaberg Flagship Studio</h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Located at 75 Bourbong St, Bundaberg, QLD 4670. Our private, sterile studio space delivers a calm, world-class tattooing and piercing experience.
          </p>
          <ul className="space-y-2 text-xs text-zinc-300 pt-2">
            <li>&bull; Strictly by appointment only (no walk-ins)</li>
            <li>&bull; Hospital-grade sterilization and autoclave protocols</li>
            <li>&bull; Comfortable private styling suites</li>
          </ul>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-4">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Australia-Wide Mobile Tours</h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Cannot make it to Bundaberg? Our planned 2027 stops include Brisbane, the Gold Coast, Sydney, Melbourne, Canberra, Adelaide, Cairns, Darwin, Perth and Hobart.
          </p>
          <ul className="space-y-2 text-xs text-zinc-300 pt-2">
            <li>&bull; Fully mobile sterile medical setup</li>
            <li>&bull; Custom travel quotes per location</li>
            <li>&bull; Check our active tour dates for city stops</li>
          </ul>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-amber-500/30 p-8 rounded-2xl text-center space-y-4">
        <h3 className="text-2xl font-bold text-amber-400">Ready to Book Your Session?</h3>
        <p className="text-sm text-zinc-300 max-w-xl mx-auto">
          Submit your appointment request with your preferred format (Bundaberg Studio vs Mobile Tour) and secure your slot with our $300 deposit.
        </p>
        <div className="pt-2">
          <Link 
            href="/book-tattoo-studio-near-me/"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-amber-500/20"
          >
            Book Appointment Now
          </Link>
        </div>
      </div>
    </div>
      <PageGuide path="/mobile-tattoo-artist/" />
      <FaqSection breadcrumb="Studio & Mobile" path="/mobile-tattoo-artist/" {...PAGE_FAQS['/mobile-tattoo-artist/']} />
    </div>
  );
}
