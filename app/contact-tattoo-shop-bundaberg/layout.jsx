import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Tattoo Shop Bundaberg | Contact The Tattoo House QLD',
  description:
    'Contact our tattoo shop Bundaberg clients visit at 75 Bourbong St. Call 0489 980 653, message on WhatsApp or send an enquiry to book online.',
  path: '/contact-tattoo-shop-bundaberg/',
});

export default function ContactLayout({ children }) {
  return (
    <div className="bg-[#0B0C10]">
      {children}
      <PageGuide path="/contact-tattoo-shop-bundaberg/" />
      <FaqSection path="/contact-tattoo-shop-bundaberg/" {...PAGE_FAQS['/contact-tattoo-shop-bundaberg/']} />
    </div>
  );
}
