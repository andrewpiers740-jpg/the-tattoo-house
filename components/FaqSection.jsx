import FaqAccordion from '@/components/FaqAccordion';
import { canonicalUrl } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { CONTENT_UPDATED } from '@/src/data/pageFaqs';

export function LastUpdated({ date = CONTENT_UPDATED, className = 'text-xs text-zinc-400 text-center' }) {
  const label = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <p className={className}>
      Last updated: <time dateTime={date}>{label}</time>
    </p>
  );
}

/**
 * Visible FAQs plus matching FAQPage and WebPage (dateModified) schema, so the
 * structured data can never drift from what visitors read.
 */
export default function FaqSection({ path, title, items, updated = CONTENT_UPDATED, webPage = true, showDate = true, breadcrumb }) {
  const url = canonicalUrl(path);
  const graph = [
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
  if (webPage) graph.push({ '@type': 'WebPage', '@id': `${url}#webpage`, url, dateModified: updated });
  if (breadcrumb) graph.push(getBreadcrumbSchema(breadcrumb, path));

  return (
    <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />
      <div className="text-center space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#F5C542]">Frequently asked questions</span>
        <h2 className="text-2xl sm:text-4xl font-bold uppercase font-serif tracking-wide">{title}</h2>
      </div>
      <FaqAccordion items={items} />
      {showDate && <LastUpdated date={updated} />}
    </section>
  );
}
