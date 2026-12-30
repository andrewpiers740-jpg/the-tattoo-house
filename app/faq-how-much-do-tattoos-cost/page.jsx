'use client';

import { useState } from 'react';
import Link from 'next/link';
import { EXPANDED_FAQS, SITE } from '@/src/config/site';
import { Plus, Minus, HelpCircle, Calendar } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": EXPANDED_FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <PageBackdrop src="/images/how-much-do-tattoos-cost-coffee-phone.webp" alt="Coffee and a phone, for looking up how much do tattoos cost" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>EXPERT KNOWLEDGE BASE</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            How Much Do Tattoos Cost? Prices &amp; Common Questions
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">How much do tattoos cost, how do deposits work and what should you bring? Find clear answers on bookings, hygiene, mobile travel and aftercare at {SITE.name}.</p>
        </div>

        {/* Full-Width Minimalist Horizontal Accordion */}
        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl space-y-2">
          {EXPANDED_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="border-b border-white/25 py-6 last:border-b-0"
              >
                <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center text-left gap-4 group focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#F5C542] transition font-serif">
                    {faq.q}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F5C542] shrink-0 group-hover:bg-[#F5C542] group-hover:text-black transition">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                </h2>

                <div hidden={!isOpen} className="pt-4 pb-2 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed animate-fadeIn">
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking CTA */}
        <div className="bg-[#12141A] border border-[#F5C542]/30 rounded-2xl p-10 text-center space-y-6 shadow-2xl">
          <h2 className="text-2xl font-bold uppercase font-serif text-white">Still Have Questions?</h2>
          <p className="text-xs text-[#9CA3AF] max-w-lg mx-auto leading-relaxed">
            Reach out directly via our contact page or WhatsApp. We review all enquiries within 24–48 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/contact-tattoo-shop-bundaberg/"
              className="bg-black/60 hover:bg-white/10 text-white border border-white/20 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition"
            >
              Contact Studio
            </Link>
            <Link 
              href="/book-tattoo-studio-near-me/"
              className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition shadow-lg flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
