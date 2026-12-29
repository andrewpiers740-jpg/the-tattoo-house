import Link from 'next/link';
import { TOUR_DATES } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';
import { Calendar, MapPin } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Australia-Wide Mobile Tour Dates | The Tattoo House',
  description:
    'View upcoming mobile tattoo & piercing tour stops in Brisbane, Gold Coast, Sydney & Melbourne with licensed artists from The Tattoo House.',
  path: '/tour-dates/',
});

export default function TourDatesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Australia-Wide Mobile Tour Dates</h1>
        <p className="text-zinc-400 text-sm">Catch our resident artists on tour across capital cities and regional guest studios.</p>
      </div>

      <div className="space-y-4 mb-12">
        {TOUR_DATES.map(tour => (
          <div key={tour.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <h3 className="text-xl font-bold text-white">{tour.city}</h3>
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
                href={`/booking/?service=Mobile Tour - ${encodeURIComponent(tour.city)}`}
                className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition"
              >
                Book Stop
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
