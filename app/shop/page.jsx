'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { PRODUCTS, CATEGORIES } from '@/src/config/site';
import { useCart } from '@/components/CartContext';
import { Search, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

function ShopContent() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'all';
  const { addToCart } = useCart();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-2">Professional Tattoo Supplies</h1>
        <p className="text-zinc-400 text-sm">Industrial-grade rotary machines, sterile needles, REACH compliant inks, and barrier equipment shipped Australia-wide.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          <Link 
            href="/shop/"
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${categoryFilter === 'all' ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'}`}
          >
            All Supplies
          </Link>
          {CATEGORIES.map(c => (
            <Link 
              key={c.id}
              href={`/shop/?category=${c.id}`}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${categoryFilter === c.id ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'}`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-3 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search supplies..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(prod => (
          <div key={prod.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col group">
            <div className="relative h-60 bg-black overflow-hidden">
              <Image 
                src={prod.image} 
                alt={prod.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-105 transition duration-500" 
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-amber-500 text-black text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                {prod.badge}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-white mb-1">{prod.name}</h3>
                <p className="text-xs text-zinc-400 line-clamp-2">{prod.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-amber-400 font-bold text-lg">${prod.price.toFixed(2)} AUD</span>
                <button 
                  onClick={() => addToCart(prod)}
                  className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-4 py-2 rounded-lg text-xs uppercase tracking-wider transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading shop catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
