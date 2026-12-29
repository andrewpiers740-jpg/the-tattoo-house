'use client';
import { useState } from 'react';
import Image from 'next/image';
import { WORK_GALLERY } from '@/src/config/site';

export default function WorkPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Realism', 'Fine Line', 'Japanese', 'Colour', 'Traditional', 'Blackwork'];

  const filtered = filter === 'All' ? WORK_GALLERY : WORK_GALLERY.filter(w => w.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Selected Portfolio Work</h1>
        <p className="text-zinc-400 text-sm">Explore master tattoos and body piercing portfolios crafted by our resident artists at The Tattoo House.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${filter === cat ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(item => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden group">
            <div className="relative h-80 bg-black overflow-hidden">
              <Image 
                src={item.image} 
                alt={item.title} 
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
              <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-amber-400 font-medium">Artist: {item.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
