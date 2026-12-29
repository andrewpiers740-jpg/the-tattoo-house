'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { X, Search, CheckCircle, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import TrustpilotStars, { TrustpilotLogoMark } from './TrustpilotStars';
import { REVIEWS, REVIEW_STATS } from '@/src/data/reviews';

export default function TrustpilotModal({ isOpen, onClose, selectedReview = null }) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectingReview, setInspectingReview] = useState(selectedReview);

  // Sync selected review if passed from parent
  const activeReview = inspectingReview || selectedReview;

  const filteredReviews = useMemo(() => {
    return REVIEWS.filter(r => {
      const matchCategory = 
        activeTab === 'all' ||
        (activeTab === 'tattoo' && r.category === 'tattoo') ||
        (activeTab === 'piercing' && r.category === 'piercing') ||
        (activeTab === 'mobile' && r.type === 'mobile') ||
        (activeTab === 'studio' && r.type === 'studio');

      const matchSearch =
        searchQuery === '' ||
        r.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.artist.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchSearch;
    });
  }, [activeTab, searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div 
        className="bg-[#12141A] border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col text-white shadow-2xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#00B67A]/15 flex items-center justify-center border border-[#00B67A]/30">
              <TrustpilotLogoMark className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base font-serif">Trustpilot Verified Reviews</span>
                <span className="bg-[#00B67A]/20 text-[#00B67A] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Official Score
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 mt-0.5">
                <TrustpilotStars rating={5} size="sm" />
                <span className="font-bold text-white">{REVIEW_STATS.averageRating} / 5.0</span>
                <span>&bull;</span>
                <span>Based on {REVIEW_STATS.totalReviews} genuine client sessions</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => {
              setInspectingReview(null);
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white flex items-center justify-center transition border border-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Detailed Single Review Inspection View (if opened directly or clicked) */}
        {activeReview ? (
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <button 
                  onClick={() => setInspectingReview(null)}
                  className="text-xs text-[#F5C542] hover:underline font-bold mb-3 flex items-center gap-1"
                >
                  &larr; Back to all 420+ reviews
                </button>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">{activeReview.fullName}</h3>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#00B67A] font-semibold bg-[#00B67A]/10 px-2 py-0.5 rounded-full border border-[#00B67A]/30">
                    <CheckCircle className="w-3 h-3 text-[#00B67A]" />
                    Verified Booking
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-400 mt-1">
                  <span>{activeReview.date}</span>
                  <span>&bull;</span>
                  <span className="text-[#F5C542] font-medium">{activeReview.service}</span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <TrustpilotStars rating={activeReview.rating} size="md" />
                <span className="text-[11px] text-zinc-500 font-mono">Rated {activeReview.rating}.0 / 5.0</span>
              </div>
            </div>

            <div className="bg-black/50 border border-white/5 rounded-xl p-6 space-y-4">
              <h4 className="text-lg font-bold text-white font-serif">{activeReview.title}</h4>
              <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-line">{activeReview.text}</p>
            </div>

            {/* Service & Artist Snapshot */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-1">
                <span className="text-zinc-500 uppercase text-[10px] font-bold block">Artist / Piercer</span>
                <span className="text-white font-semibold text-sm flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#F5C542]" />
                  {activeReview.artist}
                </span>
              </div>

              <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-1">
                <span className="text-zinc-500 uppercase text-[10px] font-bold block">Session Location</span>
                <span className="text-white font-semibold text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#F5C542]" />
                  {activeReview.location}
                </span>
              </div>

              <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-1">
                <span className="text-zinc-500 uppercase text-[10px] font-bold block">Category</span>
                <span className="text-white font-semibold text-sm capitalize">
                  {activeReview.type === 'studio' ? 'Bundaberg Flagship Studio' : 'Australia-Wide Mobile Tour'}
                </span>
              </div>
            </div>

            {/* Direct Booking CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-zinc-400">
                Book with {activeReview.artist} for {activeReview.service}. Strictly appointment-only.
              </p>
              <Link
                href={`/booking/?service=${encodeURIComponent(activeReview.service)}`}
                onClick={onClose}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shrink-0"
              >
                <span>Book This Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          /* Multi-Review Browsing View */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Filter and Search Toolbar */}
            <div className="p-4 sm:p-5 border-b border-white/10 bg-black/20 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: `All (${REVIEWS.length})` },
                  { id: 'tattoo', label: 'Tattoos' },
                  { id: 'piercing', label: 'Piercings' },
                  { id: 'mobile', label: 'Mobile Tours' },
                  { id: 'studio', label: 'Bundaberg Studio' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-[#00B67A] text-white font-bold shadow'
                        : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search reviews or keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#00B67A]"
                />
              </div>
            </div>

            {/* Reviews List */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-4 flex-1">
              <div className="text-xs text-zinc-400 mb-2">
                Showing {filteredReviews.length} verified reviews
              </div>

              {filteredReviews.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-sm">
                  No customer reviews matched your search criteria.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredReviews.map((r) => (
                    <div
                      key={r.id}
                      onClick={() => setInspectingReview(r)}
                      className="bg-black/40 hover:bg-[#12141A] border border-white/5 hover:border-[#00B67A]/50 p-4 rounded-xl cursor-pointer transition flex flex-col justify-between group space-y-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-sm text-white group-hover:text-[#F5C542] transition font-serif">{r.author}</span>
                            <span className="inline-flex items-center text-[10px] text-[#00B67A] font-semibold bg-[#00B67A]/10 px-1.5 py-0.5 rounded">
                              ✓ Verified
                            </span>
                          </div>
                          <TrustpilotStars rating={r.rating} size="sm" />
                        </div>

                        <h5 className="font-bold text-xs text-zinc-200 line-clamp-1">{r.title}</h5>
                        <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">{r.text}</p>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-500">
                        <span className="truncate max-w-[180px] text-[#F5C542]">{r.service}</span>
                        <span>{r.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
