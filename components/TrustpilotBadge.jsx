'use client';
import TrustpilotStars, { TrustpilotLogoMark } from './TrustpilotStars';

export default function TrustpilotBadge({ onClick }) {
  return (
    <div 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick?.(); }}
      className="inline-flex items-center gap-2.5 bg-[#12141A] border border-white/10 hover:border-[#00B67A]/60 px-4 py-2 rounded-full cursor-pointer transition-all shadow-xl group"
      title="Click to view all 420+ verified Trustpilot customer reviews"
    >
      <div className="flex items-center gap-1.5">
        <TrustpilotLogoMark className="w-4 h-4" />
        <span className="text-white font-bold tracking-tight text-xs font-sans">Trustpilot</span>
      </div>
      
      <TrustpilotStars rating={5} size="sm" />
      
      <div className="flex items-center gap-1 text-[11px] text-zinc-300 font-medium">
        <span className="text-[#00B67A] font-bold">4.9</span>
        <span className="text-zinc-500">&bull;</span>
        <span className="text-zinc-300 group-hover:text-white transition">420+ Reviews</span>
      </div>
    </div>
  );
}
