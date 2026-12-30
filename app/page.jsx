import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import HomeClient from '@/components/HomeClient';
import { buildMetadata } from '@/lib/seo';
import { SERVICES, WORK_GALLERY, getServiceBySlug } from '@/src/config/site';

export const metadata = buildMetadata({
  title: 'Tattoo Shops Near Me | Book The Tattoo House Bundaberg',
  description:
    'Comparing tattoo shops near me? Book The Tattoo House, an appointment-only tattoo and piercing studio in Bundaberg QLD. Rated 4.9/5 from 425 reviews.',
  path: '/',
});

// Home page price-list entry → the service page it opens (and whose cover photo it uses).
const HOME_TATTOOS = {
  'black-grey-realism': 'black-and-grey-realism-tattoos',
  'fine-line': 'fine-line-tattoos',
  'custom-design': 'custom-tattoo-artist',
  'colour-realism': 'colour-tattoo',
  'american-traditional': 'american-traditional-tattoo-artists',
  'japanese-irezumi': 'japanese-tattoo-artist',
};

const HOME_PIERCINGS = {
  'ear-lobe': 'ear-lobe-piercing',
  'helix-cartilage': 'helix-cartilage-piercings',
  'conch-piercing': 'conch-piercings',
  'septum-piercing': 'septum-piercing',
  'nostril-piercing': 'nose-piercing',
  'navel-piercing': 'belly-button-piercing',
};

const toCards = (map) =>
  Object.entries(map).map(([id, slug]) => {
    const { name, desc, priceFrom, category } = SERVICES.find((s) => s.id === id);
    const page = getServiceBySlug(slug);
    return { name, desc, priceFrom, category, href: `/services/${slug}/`, image: page.coverImage, alt: page.coverAlt };
  });

// Picked by image so the cards differ from the service covers further down the page.
const HIGHLIGHT_TATTOOS = [
  ['wolf-headdress-woman', 'realism-tattoo'],
  ['owl-back-piece', 'custom-tattoo-artist'],
  ['kitsune-mask', 'japanese-tattoo-artist'],
];

const HIGHLIGHT_PIERCINGS = [
  ['helix-gold-cuff', 'helix-cartilage-piercings'],
  ['septum-ornate', 'septum-piercing'],
  ['conch-cuffs-and-chain', 'conch-piercings'],
];

const highlights = [
  ...HIGHLIGHT_TATTOOS.map(([name, slug]) => {
    const item = WORK_GALLERY.find((w) => w.image === `/images/tattoo-${name}.webp`);
    return { ...item, href: `/services/${slug}/` };
  }),
  ...HIGHLIGHT_PIERCINGS.map(([name, slug]) => {
    const item = getServiceBySlug(slug).gallery.find((g) => g.image === `/images/piercing-${name}.webp`);
    return { ...item, category: 'Piercing', href: `/services/${slug}/` };
  }),
];

export default function HomePage() {
  return (
    <>
      <HomeClient
        highlights={highlights}
        tattooServices={toCards(HOME_TATTOOS)}
        piercingServices={toCards(HOME_PIERCINGS)}
      />
      <FaqSection path="/" {...PAGE_FAQS['/']} />
    </>
  );
}
