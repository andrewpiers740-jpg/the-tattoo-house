'use client';
import { useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

export default function ServiceGalleryLightbox({ gallery = [], styleName = '' }) {
  const [activeImage, setActiveImage] = useState(null);

  if (!gallery || gallery.length === 0) return null;

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {gallery.map((item, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => setActiveImage(item)}
            className="group relative block w-full text-left aspect-[4/5] bg-black rounded-xl overflow-hidden cursor-pointer border border-white/[0.08] hover:border-[#F5C542]/60 transition-all shadow-xl"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
              <ZoomIn className="w-4 h-4 text-[#F5C542]" />
            </div>

            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
              <h3 className="text-xs sm:text-sm font-bold text-white uppercase font-serif tracking-wide drop-shadow-md">
                {item.title}
              </h3>
              <p className="text-[10px] sm:text-xs text-[#F5C542] drop-shadow-md">
                {item.note || (item.credit ? `Photo: ${item.credit} / Unsplash` : 'The Tattoo House portfolio')}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#12141A] border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-[#F5C542] text-white hover:text-black flex items-center justify-center transition border border-white/20"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-black">
              <Image
                src={activeImage.image}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-[#0B0C10] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white uppercase font-serif">
                  {activeImage.title}
                </h3>
                <p className="text-xs text-[#9CA3AF]">
                  {activeImage.note || (activeImage.credit ? `Reference photo: ${activeImage.credit} / Unsplash` : 'The Tattoo House portfolio')} ({styleName})
                </p>
              </div>
              <a
                href={`/book-tattoo-studio-near-me/?service=${encodeURIComponent(styleName)}`}
                className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider transition shadow"
              >
                <span>Book Similar Piece</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
