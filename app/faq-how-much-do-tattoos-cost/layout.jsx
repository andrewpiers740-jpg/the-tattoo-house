import PageGuide from '@/components/PageGuide';
import { LastUpdated } from '@/components/FaqSection';
import { buildMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildMetadata({
  title: 'How Much Do Tattoos Cost? | The Tattoo House FAQs',
  description:
    'How much do tattoos cost? See our starting prices, plus clear answers on deposits, 18+ ID, piercing, mobile visits and vouchers before you book.',
  path: '/faq-how-much-do-tattoos-cost/',
});

export default function FaqLayout({ children }) {
  return (
    <div className="bg-[#0B0C10]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ '@context': 'https://schema.org', ...getBreadcrumbSchema('FAQs', '/faq-how-much-do-tattoos-cost/') }),
        }}
      />
      {children}
      <PageGuide path="/faq-how-much-do-tattoos-cost/" />
      <LastUpdated className="text-xs text-zinc-400 text-center pb-10" />
    </div>
  );
}
