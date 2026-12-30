import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Tattoo Studio Near Me | Book & Reserve in Bundaberg',
  description:
    'Book a tattoo studio near me in Bundaberg or ask for a mobile visit. Send your idea, get a reply in 24–48 hours and secure your date with $300.',
  path: '/book-tattoo-studio-near-me/',
});

export default function BookingLayout({ children }) {
  return (
    <div className="bg-[#0B0C10]">
      {children}
      <PageGuide path="/book-tattoo-studio-near-me/" />
      <FaqSection breadcrumb="Book a Session" path="/book-tattoo-studio-near-me/" {...PAGE_FAQS['/book-tattoo-studio-near-me/']} />
    </div>
  );
}
