import Link from 'next/link';
import Image from 'next/image';
import { ARTISTS } from '@/src/config/site';

export default function ArtistsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-3">Meet Our Resident Artists</h1>
        <p className="text-zinc-400 text-sm">Award-winning talent dedicated to pristine hygiene, custom design, and lifetime masterpieces.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARTISTS.map(artist => (
          <div key={artist.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="relative h-80">
              <Image 
                src={artist.image} 
                alt={artist.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">{artist.name}</h3>
                <span className="text-amber-400 text-xs font-semibold block mb-3">{artist.role}</span>
                <p className="text-zinc-300 text-xs leading-relaxed mb-4">{artist.bio}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {artist.specialties.map((spec, i) => (
                    <span key={i} className="bg-black border border-zinc-800 text-zinc-300 text-[10px] px-2.5 py-1 rounded-full">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
              <Link 
                href={`/booking/?artist=${encodeURIComponent(artist.name)}`}
                className="w-full text-center bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition shadow-lg shadow-amber-500/20"
              >
                Book with {artist.name.split(' ')[0]} ($300 Deposit)
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
