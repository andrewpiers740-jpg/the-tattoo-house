import { SITE } from '@/src/config/site';

const encodeEmail = (s) => String(s).replace(/@/g, '&#64;').replace(/\./g, '&#46;');

export const chatProps = {
  siteName: SITE.name,
  phoneDigits: SITE.whatsapp, // country code included, no +
  phoneDisplay: SITE.phone,
  emailEncoded: encodeEmail(SITE.email),
  // Leave propertyId empty until you add your real tawk.to property ID from
  // tawk.to > Administration > Chat Widget (https://embed.tawk.to/PROPERTY_ID/WIDGET_ID).
  tawk: { propertyId: '', widgetId: SITE.tawkId || 'default' },
  quick: [
    {
      icon: 'truck',
      q: 'Studio & mobile sessions',
      a: 'We are strictly appointment-only at 75 Bourbong St, Bundaberg QLD (no walk-ins). Mobile tattoo and piercing sessions are also available Australia-wide with travel quoted per location.',
      href: '/studio-mobile/',
    },
    {
      icon: 'card',
      q: 'Deposits & how to pay',
      a: 'A $300 AUD deposit locks your session and is credited to your total. We accept Bank Transfer (OSKO), PayID, and Crypto (10% discount). New clients can use code newbie for 5% off.',
      href: '/faq/',
    },
    {
      icon: 'help',
      q: 'Rescheduling & deposits',
      a: 'We require at least 48 hours notice to reschedule an appointment. Cancellations or no-shows forfeit the non-refundable $300 AUD booking deposit.',
      href: '/terms/',
    },
  ],
};
