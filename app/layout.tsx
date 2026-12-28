'use client';
import './globals.css';
import { SITE } from '@/src/config/site';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ChatHub from '@/components/ChatHub';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>{SITE.name} — {SITE.tagline}</title>
        <meta name="description" content={SITE.tagline} />
      </head>
      <body className="bg-black text-white min-h-screen flex flex-col antialiased selection:bg-amber-500 selection:text-black">
        <Nav />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatHub />
      </body>
    </html>
  );
}
