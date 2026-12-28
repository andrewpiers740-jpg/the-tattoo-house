import Link from 'next/link';
import { SITE } from '@/src/config/site';

export default function AftercarePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Tattoo Aftercare Guide</h1>
        <p className="text-zinc-400 text-sm">Follow professional healing guidelines to ensure your fresh tattoo heals with flawless vibrancy.</p>
      </div>

      <div className="space-y-8 bg-zinc-900 border border-zinc-800 p-8 rounded-2xl">
        <section className="space-y-3">
          <h3 className="text-xl font-bold text-amber-400">Day 1 - 3: Initial Care & Bandaging</h3>
          <p className="text-sm leading-relaxed">
            Leave your second-skin bandage on for 24 to 48 hours as instructed by your artist. If using traditional wrap, remove after 2-4 hours, wash gently with warm water and antibacterial soap, pat dry with a clean paper towel, and apply a thin layer of <Link href="/shop/" className="text-amber-400 underline">InkHeal Aftercare Butter</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-amber-400">Day 4 - 14: Peeling & Moisturising</h3>
          <p className="text-sm leading-relaxed">
            Your tattoo will begin to peel lightly. Do not pick, scratch, or pull at flaking skin. Continue to apply a thin layer of aftercare butter 2-3 times daily to keep skin hydrated. Avoid swimming pools, ocean water, and baths until fully healed.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-bold text-amber-400">Sun Protection & Long Term Care</h3>
          <p className="text-sm leading-relaxed">
            Once fully healed, always apply high SPF sunscreen to protect your ink from UV fading and preserve crisp line definition.
          </p>
        </section>

        <div className="pt-6 border-t border-zinc-800 text-center">
          <Link href="/shop/" className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg text-xs uppercase tracking-wider transition">
            Shop InkHeal Aftercare Products
          </Link>
        </div>
      </div>
    </div>
  );
}
