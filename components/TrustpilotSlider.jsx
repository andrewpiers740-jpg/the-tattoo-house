'use client';
import { useState, useRef, useMemo } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, CheckCircle, MapPin, Sparkles, Star } from 'lucide-react';
import TrustpilotStars, { TrustpilotLogoMark } from './TrustpilotStars';
import TrustpilotModal from './TrustpilotModal';
import { REVIEWS, REVIEW_STATS } from '@/src/data/reviews';

export default function TrustpilotSlider() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  // Filter reviews
  const filteredReviews = useMemo(() => {
    switch (activeFilter) {
      case 'tattoo':
        return REVIEWS.filter(r => r.category === 'tattoo');
      case 'piercing':
        return REVIEWS.filter(r => r.category === 'piercing');
      case 'mobile':
        return REVIEWS.filter(r => r.type === 'mobile');
      case 'studio':
        return REVIEWS.filter(r => r.type === 'studio');
      default:
        return REVIEWS;
    }
  }, [activeFilter]);

  // Split into two sets for the two counter-scrolling rows (sample ~20 each for optimal DOM performance and smooth 60fps rendering)
  const { row1Items, row2Items } = useMemo(() => {
    const pool = filteredReviews.slice(0, 40);
    const mid = Math.ceil(pool.length / 2);
    const r1 = pool.slice(0, mid);
    const r2 = pool.slice(mid);
    return {
      row1Items: [...r1, ...r1], // duplicate for infinite loop
      row2Items: [...r2, ...r2]  // duplicate for infinite loop
    };
  }, [filteredReviews]);

  const handleCardClick = (review) => {
    setSelectedReview(review);
    setModalOpen(true);
  };

  const handleScrollRow = (direction) => {
    const offset = direction === 'left' ? -350 : 350;
    if (row1Ref.current) {
      row1Ref.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
    if (row2Ref.current) {
      row2Ref.current.scrollBy({ left: -offset, behavior: 'smooth' });
    }
  };

  // Structured Data for Trustpilot Reviews
  const trustpilotSchema = {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    "name": "The Tattoo House",
    "image": "https://thetattoohouse.com/assets/aistudio/the_tattoo_house_logo_5412cadc.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "75 Bourbong St",
      "addressLocality": "Bundaberg",
      "addressRegion": "QLD",
      "postalCode": "4670",
      "addressCountry": "Australia"
    },
    "telephone": "0489 980 653",
    "priceRange": "$$$",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "425",
      "reviewCount": "425"
    },
    "review": REVIEWS.slice(0, 5).map(r => ({
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": r.author
      },
      "datePublished": "2026-03-01",
      "reviewBody": r.text,
      "reviewRating": {
        "@type": "Rating",
        "bestRating": "5",
        "ratingValue": r.rating,
        "worstRating": "1"
      }
    }))
  };

  return (
    <section className="py-24 bg-[#0B0C10] border-t border-b border-white/10 relative overflow-hidden select-none">
      {/* Schema.org AggregateRating */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trustpilotSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        
        {/* Prominent Trustpilot Reviews Heading Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#12141A] border border-[#00B67A]/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-white uppercase tracking-[0.15em] shadow-lg">
            <TrustpilotLogoMark className="w-4 h-4 shrink-0" />
            <span>TRUSTPILOT REVIEWS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif tracking-tight text-white uppercase">
            Verified Trustpilot Reviews
          </h2>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Real feedback from tattoo &amp; piercing clients across our Bundaberg QLD studio and Australia-wide mobile sessions on Trustpilot.
          </p>
        </div>

        {/* Top Bar: Official Trustpilot Summary Block */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(0,182,122,0.12)_0,transparent_70%)] pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#00B67A]/15 border border-[#00B67A]/30 flex items-center justify-center shrink-0 shadow-lg">
              <TrustpilotLogoMark className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-xl sm:text-2xl font-black text-white font-serif tracking-tight">
                  Excellent
                </span>
                <span className="text-xl sm:text-2xl font-black text-[#00B67A] font-serif">
                  4.9
                </span>
                <span className="text-xs text-zinc-500 font-sans">out of 5</span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <TrustpilotStars rating={5} size="md" />
                <span className="text-xs text-zinc-300 font-medium flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
                  <span>
                    Based on <strong className="text-white underline decoration-[#00B67A]">{REVIEW_STATS.totalReviews} verified client reviews</strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-white font-bold ml-1">
                    <span className="text-zinc-400 font-normal">on</span>
                    <TrustpilotLogoMark className="w-4 h-4 shrink-0" />
                    <span className="tracking-tight font-sans text-white">Trustpilot</span>
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick action buttons & view all */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setSelectedReview(null);
                setModalOpen(true);
              }}
              className="bg-white/5 hover:bg-white/10 border border-white/15 text-white hover:text-[#00B67A] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-sm flex items-center gap-2"
            >
              <span>View All 420+ Reviews</span>
            </button>

            {/* Manual Left/Right Arrow Controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleScrollRow('left')}
                className="w-10 h-10 rounded-xl bg-black/60 hover:bg-[#F5C542] hover:text-black text-white border border-white/10 flex items-center justify-center transition"
                aria-label="Scroll reviews left"
                title="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleScrollRow('right')}
                className="w-10 h-10 rounded-xl bg-black/60 hover:bg-[#F5C542] hover:text-black text-white border border-white/10 flex items-center justify-center transition"
                aria-label="Scroll reviews right"
                title="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-8">
          {[
            { id: 'all', label: `All Reviews (${REVIEWS.length})` },
            { id: 'tattoo', label: `Tattoos (${REVIEWS.filter(r => r.category === 'tattoo').length})` },
            { id: 'piercing', label: `Piercings (${REVIEWS.filter(r => r.category === 'piercing').length})` },
            { id: 'mobile', label: `Mobile Australia-Wide (${REVIEWS.filter(r => r.type === 'mobile').length})` },
            { id: 'studio', label: `In-Studio Bundaberg (${REVIEWS.filter(r => r.type === 'studio').length})` }
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setActiveFilter(pill.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition ${
                activeFilter === pill.id
                  ? 'bg-[#00B67A] text-white font-bold shadow-lg shadow-[#00B67A]/25'
                  : 'bg-[#12141A] text-zinc-400 hover:text-white border border-white/5 hover:border-white/20'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

      </div>

      {/* Two Counter-Scrolling Infinite Marquee Rows */}
      <div className="space-y-6 overflow-hidden relative group">
        {/* Soft edge gradient fades */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#0B0C10] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#0B0C10] to-transparent z-10 pointer-events-none" />

        {/* Row 1: Leftward Gliding Marquee */}
        <div
          ref={row1Ref}
          className="overflow-x-auto scrollbar-none flex"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="animate-marquee-left flex gap-5 py-2 pl-4">
            {row1Items.map((review, idx) => (
              <ReviewCard 
                key={`r1-${review.id}-${idx}`} 
                review={review} 
                onClick={() => handleCardClick(review)} 
              />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Gliding Marquee */}
        <div
          ref={row2Ref}
          className="overflow-x-auto scrollbar-none flex"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="animate-marquee-right flex gap-5 py-2 pl-4">
            {row2Items.map((review, idx) => (
              <ReviewCard 
                key={`r2-${review.id}-${idx}`} 
                review={review} 
                onClick={() => handleCardClick(review)} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Subtitle / Callout */}
      <div className="text-center mt-10 text-xs text-zinc-500">
        <span>Click any card to read the full brief and book with the referenced artist.</span>
      </div>

      {/* Review Inspection Modal */}
      <TrustpilotModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedReview={selectedReview}
      />
    </section>
  );
}

function ReviewCard({ review, onClick }) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick(); }}
      className="w-[320px] sm:w-[360px] bg-[#12141A] border border-white/10 hover:border-[#00B67A]/60 rounded-2xl p-5 shrink-0 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-[#00B67A]/10 cursor-pointer text-left group/card relative"
    >
      <div className="space-y-3">
        {/* Author + Verified Badge + Date */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-white group-hover/card:text-[#F5C542] transition font-serif">
                {review.author}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#00B67A] font-bold bg-[#00B67A]/10 px-1.5 py-0.5 rounded border border-[#00B67A]/25">
                <CheckCircle className="w-2.5 h-2.5 text-[#00B67A]" />
                Verified
              </span>
            </div>
            <span className="text-[11px] text-zinc-500 block mt-0.5">{review.date}</span>
          </div>

          <TrustpilotStars rating={review.rating} size="sm" />
        </div>

        {/* Review Title */}
        <h4 className="font-bold text-sm text-white font-serif line-clamp-1 group-hover/card:text-zinc-100">
          {review.title}
        </h4>

        {/* Review Body */}
        <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Card Footer Details */}
      <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-[#F5C542] font-semibold truncate max-w-[190px]">
            {review.service}
          </span>
          <span className="text-zinc-500 text-[10px] truncate max-w-[120px]">
            {review.artist.split(' ')[0]} {review.artist.split(' ')[1] ? review.artist.split(' ')[1].charAt(0) + '.' : ''}
          </span>
        </div>

        <div className="flex items-center justify-between text-[10px] text-zinc-500">
          <span className="flex items-center gap-1 truncate max-w-[200px]">
            <MapPin className="w-3 h-3 text-zinc-400 shrink-0" />
            <span className="truncate">{review.location}</span>
          </span>
          <span className="text-[#00B67A] group-hover/card:underline font-semibold">
            Read & Book &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}
