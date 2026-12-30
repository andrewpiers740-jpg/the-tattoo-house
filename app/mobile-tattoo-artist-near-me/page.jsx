import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { TOUR_DATES } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';
import { Calendar, MapPin } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Mobile Tattoo Artist Near Me | Reserve a Tour Date',
  description:
    'Looking for a mobile tattoo artist near me? See our 2027 tour stops across Australia and request a visit from The Tattoo House Bundaberg artists.',
  path: '/mobile-tattoo-artist-near-me/',
});

export default function TourDatesPage() {
  return (
    <div className="relative isolate">
      <PageBackdrop src="/images/mobile-tattoo-artist-near-me-country-road.webp" alt="Country road, for finding a mobile tattoo artist near me" />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Mobile Tattoo Artist Near Me: Tour Dates</h1>
        <p className="text-zinc-400 text-sm">See where our Bundaberg artists plan to travel in 2027, or ask about a visit to your area. Each date is confirmed when you book.</p>
      </div>

      <div className="space-y-4 mb-12">
        {TOUR_DATES.map(tour => (
          <div key={tour.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <h2 className="text-xl font-bold text-white">{tour.city}</h2>
              </div>
              <p className="text-xs text-zinc-400">Venue: {tour.venue}</p>
              <p className="text-xs text-amber-400 font-semibold flex items-center gap-1.5 mt-1">
                <Calendar className="w-3.5 h-3.5" />
                {tour.dates}
              </p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase">
                {tour.status}
              </span>
              <Link 
                href={`/book-tattoo-studio-near-me/?service=Mobile Tour - ${encodeURIComponent(tour.city)}`}
                className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition"
              >
                Book Stop
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
      <PageGuide path="/mobile-tattoo-artist-near-me/" />
      <FaqSection breadcrumb="Tour Dates" path="/mobile-tattoo-artist-near-me/" {...PAGE_FAQS['/mobile-tattoo-artist-near-me/']} />
    </div>
  );
}
