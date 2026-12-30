import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

/** Collapsible FAQ list. Native <details> keeps every answer in the HTML and works without JavaScript. */
export default function FaqAccordion({ items }) {
  return (
    <div className="space-y-3">
      {items.map(({ q, a, href, link }) => (
        <details key={q} className="group bg-[#12141A] border border-white/10 rounded-xl open:border-[#F5C542]/40">
          <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:text-[#F5C542] transition">
            <h3 className="text-base font-bold font-serif">{q}</h3>
            <ChevronDown aria-hidden="true" className="w-5 h-5 shrink-0 text-[#F5C542] transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-6 pb-6 space-y-2">
            <p className="text-sm text-[#9CA3AF] leading-relaxed">{a}</p>
            {href && (
              <Link href={href} className="inline-block text-xs font-bold text-[#F5C542] hover:text-white transition">
                {link} →
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
