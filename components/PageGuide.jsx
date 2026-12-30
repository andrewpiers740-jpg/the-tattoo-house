import Link from 'next/link';
import { PAGE_GUIDES } from '@/src/data/pageGuides';

/** A question heading with a short direct answer, followed by linked cards. */
export function GuideSection({ eyebrow, title, intro, cards }) {
  return (
    <section className="py-16 lg:py-20 border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#F5C542] text-xs font-bold uppercase tracking-wider">{eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-1 font-serif uppercase">{title}</h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed mt-4">{intro}</p>
        </div>
        <div className={`grid grid-cols-1 gap-6 ${cards.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
          {cards.map(([heading, text, href, link]) => (
            <div key={heading} className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col hover:border-[#F5C542]/40 transition duration-300">
              <h3 className="text-lg font-bold text-white font-serif mb-3">{heading}</h3>
              <p className="text-sm text-[#9CA3AF] leading-relaxed mb-5">{text}</p>
              <Link href={href} className="text-[#F5C542] hover:underline text-xs font-bold mt-auto uppercase tracking-wider">
                {link} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The guide written for a page in src/data/pageGuides.js, or nothing if it has none. */
export default function PageGuide({ path }) {
  const guide = PAGE_GUIDES[path];
  return guide ? <GuideSection {...guide} /> : null;
}
