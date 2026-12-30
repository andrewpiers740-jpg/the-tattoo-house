import PageGuide from '@/components/PageGuide';
import FaqSection from '@/components/FaqSection';
import { PAGE_FAQS } from '@/src/data/pageFaqs';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { ShieldCheck, Calendar, Check, X, Sparkles } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export const metadata = buildMetadata({
  title: 'Tattoo Aftercare Guide | Trusted Steps to Heal Well',
  description:
    'Follow our tattoo aftercare steps day by day, with piercing care, products to choose and warning signs. Save the guide before you book your session.',
  path: '/tattoo-aftercare/',
});

export default function AftercareGuidePage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Professional Tattoo and Piercing Aftercare Guide",
    "description": "Step-by-step healing roadmap for new tattoos and body piercings by The Tattoo House.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Days 1 to 3: Fresh Ink & Initial Wrap",
        "text": "Keep bandage on for 24-48 hours as instructed. Wash gently with lukewarm water and antibacterial soap. Pat dry and apply a paper-thin layer of fragrance-free aftercare balm."
      },
      {
        "@type": "HowToStep",
        "name": "Days 4 to 14: Peeling & Scab Care",
        "text": "Allow skin to peel naturally. Never pick or scratch flaking skin. Moisturize sparingly. For piercings, spray sterile saline twice daily."
      },
      {
        "@type": "HowToStep",
        "name": "Weeks 3 to 6: Settling & UV Protection",
        "text": "Skin regenerates fully. Continue protecting ink with high SPF sunscreen to maintain vibrant contrast."
      }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
      { "@type": "ListItem", "position": 2, "name": "Aftercare Guide", "item": `${SITE_URL}/tattoo-aftercare/` }
    ]
  };

  return (
    <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 selection:bg-[#F5C542] selection:text-black">
      <PageBackdrop src="/images/tattoo-aftercare-water-hands.webp" alt="Hands under clean water, the first step in tattoo aftercare" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Hero & Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="text-xs text-[#9CA3AF] tracking-wider">
            <Link href="/" className="hover:text-white transition">Home</Link> &gt; <span className="text-[#F5C542]">AFTERCARE GUIDE</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PROFESSIONAL HEALING ROADMAP</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black uppercase font-serif tracking-tight text-white">
            Tattoo Aftercare &amp; Piercing Healing Guide
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed">Good care protects your skin and your design. Follow this day-by-day guide from {SITE.name} for new tattoos and piercings. *Medical disclaimer: Consult a qualified clinician for any clinical concerns.*</p>
        </div>

        {/* Interactive Healing Timeline (Step Cards) */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold uppercase font-serif text-white text-center mb-8">Day-by-Day Healing Timeline</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 space-y-4 shadow-xl">
              <span className="text-xs bg-[#F5C542]/20 text-[#F5C542] font-mono font-bold px-3 py-1 rounded-md">PHASE 1</span>
              <h3 className="text-xl font-bold text-white font-serif">Days 1 – 3: Fresh Ink & Wrap</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Leave your initial protective bandage on for 24 to 48 hours as instructed by your artist. Wash gently with lukewarm water and mild antibacterial soap. Pat dry with clean paper towel and apply a paper-thin layer of aftercare butter.
              </p>
            </div>

            <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 space-y-4 shadow-xl">
              <span className="text-xs bg-[#F5C542]/20 text-[#F5C542] font-mono font-bold px-3 py-1 rounded-md">PHASE 2</span>
              <h3 className="text-xl font-bold text-white font-serif">Days 4 – 14: Peeling & Itch</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Your tattoo will begin to peel lightly like a sunburn. Never pick, scratch, or scrub flaking skin. Moisturize sparingly 2-3 times daily. For piercings, spray sterile isotonic saline twice daily without twisting jewelry.
              </p>
            </div>

            <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 space-y-4 shadow-xl">
              <span className="text-xs bg-[#F5C542]/20 text-[#F5C542] font-mono font-bold px-3 py-1 rounded-md">PHASE 3</span>
              <h3 className="text-xl font-bold text-white font-serif">Weeks 3 – 6: Settling & UV Care</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                The top layer of skin has regenerated, but deeper dermal healing continues. Always apply high SPF sunscreen when outdoors to protect ink contrast from UV fading.
              </p>
            </div>

            <div className="bg-[#12141A] border border-white/10 rounded-2xl p-8 space-y-4 shadow-xl">
              <span className="text-xs bg-[#F5C542]/20 text-[#F5C542] font-mono font-bold px-3 py-1 rounded-md">PHASE 4</span>
              <h3 className="text-xl font-bold text-white font-serif">Piercing Healing & Downsizing</h3>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Initial jewelry posts are purposely longer to accommodate swelling. Visit our studio at 4–6 weeks for a professional downsizing check to prevent snagging and angle shift.
              </p>
            </div>

          </div>
        </div>

        {/* Do's & Don'ts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          
          <div className="bg-[#12141A] border border-emerald-500/30 rounded-2xl p-8 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-emerald-400 uppercase font-serif flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>DOS FOR PROPER HEALING</span>
            </h3>
            <ul className="space-y-3 text-xs text-zinc-300">
              <li className="flex items-start gap-2">&bull; Wash hands thoroughly before touching your tattoo or piercing.</li>
              <li className="flex items-start gap-2">&bull; Wear loose, breathable cotton clothing over fresh body art.</li>
              <li className="flex items-start gap-2">&bull; Use sterile saline spray twice daily for piercings.</li>
            </ul>
          </div>

          <div className="bg-[#12141A] border border-red-500/30 rounded-2xl p-8 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-red-400 uppercase font-serif flex items-center gap-2">
              <X className="w-5 h-5" />
              <span>DONTS TO AVOID INFECTION</span>
            </h3>
            <ul className="space-y-3 text-xs text-zinc-300">
              <li className="flex items-start gap-2">&bull; Do not submerge in pools, baths, or oceans until fully healed (min 4 weeks).</li>
              <li className="flex items-start gap-2">&bull; Do not pick scabs, peel skin, or twist piercing jewelry.</li>
              <li className="flex items-start gap-2">&bull; Do not apply heavy petroleum ointments (Vaseline/Paw Paw) to fresh tattoos.</li>
            </ul>
          </div>

        </div>

        {/* Booking CTA */}
        <div className="bg-[#12141A] border border-[#F5C542]/30 rounded-2xl p-10 text-center max-w-2xl mx-auto space-y-6 shadow-2xl">
          <h3 className="text-2xl font-bold uppercase font-serif text-white">Need a Touch-Up or Consultation?</h3>
          <p className="text-xs text-[#9CA3AF]">Book an appointment with Sami Grace, Mikaela, or Shannon at our Bundaberg studio.</p>
          <Link 
            href="/book-tattoo-studio-near-me/"
            className="inline-flex items-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition shadow-lg"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Touch-Up or Consultation</span>
          </Link>
        </div>

      </div>
      <PageGuide path="/tattoo-aftercare/" />
      <FaqSection path="/tattoo-aftercare/" {...PAGE_FAQS['/tattoo-aftercare/']} />
    </div>
  );
}
