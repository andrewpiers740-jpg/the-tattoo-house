'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WORK_GALLERY, WORK_CATEGORY_PAGES } from '@/src/config/site';
import PageBackdrop from '@/components/PageBackdrop';

const PAGE_SIZE = 24;

export default function WorkPage() {
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = ['All', 'Realism', 'Fine Line', 'Japanese', 'Colour', 'Traditional', 'Illustrative', 'Ornamental', 'Lettering'];

  const filtered = filter === 'All' ? WORK_GALLERY : WORK_GALLERY.filter(w => w.category === filter);

  return (
    <div className="relative isolate">
      <PageBackdrop src="/images/tattoo-studios-near-me-drawings.webp" alt="Tattoo drawings on a table, for anyone comparing tattoo studios near me" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Tattoo Studios Near Me: See Our Finished Work</h1>
        <p className="text-zinc-400 text-sm">Comparing tattoo studios near me? Look through finished tattoos from The Tattoo House portfolio, from fine line florals to full realism sleeves.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => { setFilter(cat); setVisible(PAGE_SIZE); }}
            aria-pressed={filter === cat}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${filter === cat ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.slice(0, visible).map(item => (
          <Link key={item.id} href={`/services/${WORK_CATEGORY_PAGES[item.category]}/`} className="block bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group">
            <div className="relative aspect-[4/5] bg-black overflow-hidden">
              <Image 
                src={item.image} 
                alt={item.alt} 
                fill 
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition duration-500" 
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                {item.category}
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-lg font-bold text-white mb-1 group-hover:text-amber-400 transition">{item.title}</h2>
              {item.artist && <p className="text-xs text-amber-400 font-medium">Artist: {item.artist}</p>}
            </div>
          </Link>
        ))}
      </div>

      {visible < filtered.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisible(visible + PAGE_SIZE)}
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition"
          >
            Show More Work ({filtered.length - visible})
          </button>
        </div>
      )}
    </div>
    </div>
  );
}
