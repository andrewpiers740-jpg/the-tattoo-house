import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import Image from 'next/image';
import { buildMetadata } from '@/lib/seo';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Flash Tattoo Designs | Book The Tattoo House QLD',
  description:
    'Choose a flash tattoo that is already drawn, sized and priced. Claim your design and book an appointment at 75 Bourbong St, Bundaberg QLD.',
  path: '/flash-tattoo/',
});

export default function FlashDaysPage() {
  const flashPieces = [
    { id: 1, name: "Neo-Traditional Panther", price: "$280", size: "12cm x 10cm", image: "/images/american-traditional-tattoo-artists-two-headed-snake.webp", alt: "Traditional tattoo of a two-headed snake" },
    { id: 2, name: "Classic Dagger & Rose", price: "$230", size: "10cm x 8cm", image: "/images/illustrative-tattoo-snake-dagger.webp", alt: "Black and grey tattoo of a snake wrapped around a dagger" },
    { id: 3, name: "Japanese Cherry Blossom Wave", price: "$360", size: "15cm x 12cm", image: "/images/oriental-tattoo-chrysanthemum-sleeve.webp", alt: "Japanese-style chrysanthemum sleeve tattoo" },
    { id: 4, name: "Fine Line Geometric Crescent", price: "$200", size: "10cm x 10cm", image: "/images/tattoo-crescent-sun-ornament.webp", alt: "Ornamental crescent and sun tattoo" }
  ];

  return (
    <div className="relative isolate">
      <PageBackdrop src="/images/flash-tattoo-traditional.webp" alt="Sheet of traditional flash tattoo drawings" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-3">Flash Tattoo Designs Ready to Book</h1>
        <p className="text-zinc-400 text-sm">Choose a flash tattoo that is ready to go on your next visit to 75 Bourbong St, Bundaberg. Each design has a set size and price.</p>
        <p className="text-zinc-400 text-xs mt-3">Photos show finished tattoos in a similar style, not the flash drawing itself. Ask us to see the design before you claim it.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashPieces.map(piece => (
          <div key={piece.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col group">
            <Link href={`/book-tattoo-studio-near-me/?service=Flash Design: ${encodeURIComponent(piece.name)}`} tabIndex={-1} aria-hidden="true" className="block relative h-64 bg-black overflow-hidden">
              <Image 
                src={piece.image} 
                alt={piece.alt} 
                fill 
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition" 
                referrerPolicy="no-referrer"
              />
            </Link>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-bold text-base text-white mb-1">{piece.name}</h2>
                <span className="text-xs text-zinc-400 block mb-3">Placement Size: {piece.size}</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <span className="text-amber-400 font-bold text-lg">{piece.price}</span>
                <Link 
                  href={`/book-tattoo-studio-near-me/?service=Flash Design: ${encodeURIComponent(piece.name)}`}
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
      <PageGuide path="/flash-tattoo/" />
      <FaqSection breadcrumb="Flash Days" path="/flash-tattoo/" {...PAGE_FAQS['/flash-tattoo/']} />
    </div>
  );
}
