import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Tattoo Studios Near Me | See The Tattoo House Work',
  description:
    'Comparing tattoo studios near me? See finished fine line, realism, colour and traditional work from The Tattoo House in Bundaberg, then book yours.',
  path: '/tattoo-studios-near-me/',
});

export default function WorkLayout({ children }) {
  return (
    <div className="bg-[#0B0C10]">
      {children}
      <PageGuide path="/tattoo-studios-near-me/" />
      <FaqSection breadcrumb="Portfolio" path="/tattoo-studios-near-me/" {...PAGE_FAQS['/tattoo-studios-near-me/']} />
    </div>
  );
}
