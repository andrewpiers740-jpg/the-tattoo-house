import Link from 'next/link';
import Image from 'next/image';
import { SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Flash Days & Pre-Drawn Tattoo Art | The Tattoo House',
  description:
    'Browse exclusive pre-drawn tattoo flash sheets ready to claim at The Tattoo House, 75 Bourbong St Bundaberg QLD. Appointment-only bookings.',
  path: '/flash-days/',
});

export default function FlashDaysPage() {
  const flashPieces = [
    { id: 1, name: "Neo-Traditional Panther", price: "$250", size: "12cm x 10cm", image: SITE.logo },
    { id: 2, name: "Classic Dagger & Rose", price: "$200", size: "10cm x 8cm", image: SITE.logo },
    { id: 3, name: "Japanese Cherry Blossom Wave", price: "$320", size: "15cm x 12cm", image: SITE.logo },
    { id: 4, name: "Fine Line Geometric Crescent", price: "$180", size: "10cm x 10cm", image: SITE.logo }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-3">Flash Days & Pre-Drawn Art</h1>
        <p className="text-zinc-400 text-sm">Claim pre-drawn flash pieces ready to tattoo on your next visit to 75 Bourbong St, Bundaberg.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashPieces.map(piece => (
          <div key={piece.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col group">
            <div className="relative h-64 bg-black">
              <Image 
                src={piece.image} 
                alt={piece.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-white mb-1">{piece.name}</h3>
                <span className="text-xs text-zinc-400 block mb-3">Placement Size: {piece.size}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <span className="text-amber-400 font-bold text-lg">{piece.price}</span>
                <Link 
                  href={`/booking/?service=Flash Design: ${encodeURIComponent(piece.name)}`}
                  className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-4 py-2 rounded-lg text-xs uppercase tracking-wider transition"
                >
                  Claim Piece
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
