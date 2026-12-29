import './globals.css';
import type { Metadata } from 'next';
import { SITE } from '@/src/config/site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import SupportChat from '@/components/SupportChat';
import { chatProps } from '@/src/config/chat';
import { getOrganizationSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: 'The Tattoo House | Bundaberg Tattoo & Piercing Studio',
  description:
    'Bundaberg appointment-only tattoo & piercing studio with Australia-wide mobile services. Licensed QLD artists & implant-grade titanium.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: SITE.name,
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = getOrganizationSchema();

  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen flex flex-col antialiased selection:bg-amber-500 selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Nav />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <SupportChat {...chatProps} />
      </body>
    </html>
  );
}
