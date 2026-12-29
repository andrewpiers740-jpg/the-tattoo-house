import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { getMerchantReturnPolicySchema } from '@/lib/schema';
import { Gift, Check, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export const metadata = buildMetadata({
  title: 'Digital Gift Vouchers ($300–$1000) | The Tattoo House',
  description:
    'Order digital or physical gift vouchers for tattoo & piercing sessions at The Tattoo House Bundaberg QLD or Australia-wide mobile visits. Valid 3 years.',
  path: '/gift-cards/',
});

export default function GiftCardsPage() {
  const tiers = [
    { amount: 300, name: "Session Deposit Voucher", desc: "Covers the standard booking deposit for any custom tattoo session or professional piercing appointment.", badge: "Most Popular" },
    { amount: 500, name: "Half-Day / Multi-Piece Voucher", desc: "Ideal for medium compositions, forearm/calf pieces, or multiple piercing stylings.", badge: "Great Value" },
    { amount: 1000, name: "Full Immersion / Custom Package", desc: "Comprehensive voucher for large-scale realism sleeves, chest pieces, or full day backpieces.", badge: "Ultimate Gift" }
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
      { "@type": "ListItem", "position": 2, "name": "Gift Vouchers", "item": `${SITE_URL}/gift-cards/` }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do studio gift vouchers work?",
        "acceptedAnswer": { "@type": "Answer", "text": "Digital gift vouchers are delivered instantly via email and can be redeemed for any tattoo session, piercing, or booking deposit at 75 Bourbong St, Bundaberg QLD or our Australia-wide mobile tour stops." }
      },
      {
        "@type": "Question",
        "name": "What payment methods are accepted?",
        "acceptedAnswer": { "@type": "Answer", "text": "We accept Bank Transfer (OSKO), PayID, and Crypto (with a 10% discount). New clients can also apply discount code 'newbie' for 5% off eligible services." }
      }
    ]
  };

  const returnPolicySchema = {
    "@context": "https://schema.org",
    ...getMerchantReturnPolicySchema(),
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(returnPolicySchema) }} />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Hero & Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs text-[#9CA3AF] tracking-wider">
            <Link href="/" className="hover:text-white transition">Home</Link> &gt; <span className="text-[#F5C542]">GIFT VOUCHERS</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <Gift className="w-3.5 h-3.5" />
            <span>LUXURY STUDIO VOUCHERS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            GIFT VOUCHERS
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">
            Digital and physical vouchers for appointment-only tattoo and piercing sessions at 75 Bourbong St, Bundaberg QLD 4670 or Australia-wide mobile visits. Valid for 3 years.
          </p>
        </div>

        {/* Voucher Tier Cards (3-column uniform dark grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div key={tier.amount} className="bg-[#12141A] border border-white/10 rounded-2xl p-8 flex flex-col justify-between shadow-xl relative group hover:border-[#F5C542]/50 transition duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-[#F5C542]/10 text-[#F5C542] flex items-center justify-center">
                    <Gift className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] bg-black/60 border border-white/10 text-[#F5C542] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {tier.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white font-serif">${tier.amount} AUD</h3>
                <h4 className="text-base font-bold text-amber-300">{tier.name}</h4>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">{tier.desc}</p>

                <ul className="space-y-2 pt-2 border-t border-white/5 text-xs text-zinc-300">
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#F5C542]" /> Instant digital email delivery</li>
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#F5C542]" /> Redeemable for any artist</li>
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#F5C542]" /> Valid for 3 full years</li>
                </ul>
              </div>

              <div className="pt-8">
                <Link 
                  href={`/booking/?voucher=${tier.amount}`}
                  className="w-full bg-black/60 hover:bg-[#F5C542] hover:text-black text-white border border-white/10 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 group-hover:border-[#F5C542]"
                >
                  <span>Select & Request</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* How Redemption & Payment Works */}
        <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl space-y-6 text-sm text-[#9CA3AF] leading-relaxed">
          <h2 className="text-2xl font-bold uppercase font-serif text-white">How Redemption & Payment Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-black/40 border border-white/5 p-6 rounded-xl space-y-2">
              <h3 className="font-bold text-white text-base">1. Request & Payment</h3>
              <p className="text-xs">Select your voucher tier and submit. We accept Bank Transfer (OSKO), PayID, and Crypto (10% off).</p>
            </div>
            <div className="bg-black/40 border border-white/5 p-6 rounded-xl space-y-2">
              <h3 className="font-bold text-white text-base">2. Instant Voucher Code</h3>
              <p className="text-xs">Once verified, we email a unique voucher code and gift certificate ready to print or forward.</p>
            </div>
            <div className="bg-black/40 border border-white/5 p-6 rounded-xl space-y-2">
              <h3 className="font-bold text-white text-base">3. Booking & ID</h3>
              <p className="text-xs">The recipient books their studio or mobile appointment online. 18+ government photo ID required for tattooing.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
