import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Wholesale Studio & Artist Supplies | The Tattoo House',
  description:
    'Apply for trade pricing on sterile cartridges, nitrile gloves, inks & barrier equipment dispatched from Bundaberg QLD to licensed AU studios.',
  path: '/wholesale/',
});

export default function WholesalePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-3">Wholesale Studio & Artist Supply</h1>
        <p className="text-zinc-400 text-sm">Bulk pricing on sterile cartridges, nitrile gloves, grips, inks, and barriers for licensed Australian tattoo studios.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-6">
        <h3 className="text-xl font-bold text-amber-400">Apply for a Wholesale Account</h3>
        <p className="text-sm leading-relaxed">
          We supply licensed studios across Australia with commercial trade discounts starting at 15% to 30% off retail pricing. Fast dispatch from Bundaberg QLD.
        </p>
        <div className="pt-4">
          <Link href="/contact/" className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg text-xs uppercase tracking-wider transition">
            Enquire for Wholesale Trade Account
          </Link>
        </div>
      </div>
    </div>
  );
}
