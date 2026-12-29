'use client';
import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function PreparationChecklist({ phases, faqs }) {
  const [checked, setChecked] = useState({});
  const [openFaq, setOpenFaq] = useState(0);

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalItems = phases.reduce((sum, p) => sum + p.items.length, 0);
  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-12">
      {/* Progress Bar */}
      <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
            Interactive Session Checklist
          </span>
          <p className="text-sm text-white font-semibold">
            {completedCount} of {totalItems} preparation steps ticked off
          </p>
        </div>
        <div className="w-full sm:w-56 h-2 bg-black rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-[#F5C542] transition-all duration-300"
            style={{ width: `${totalItems ? Math.round((completedCount / totalItems) * 100) : 0}%` }}
          />
        </div>
      </div>

      {/* Checklist Accordion Cards */}
      <div className="space-y-5">
        {phases.map((phase) => (
          <section
            key={phase.id}
            className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl"
          >
            <div className="border-b border-white/[0.06] pb-4 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                {phase.eyebrow}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white">
                {phase.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">{phase.intro}</p>
            </div>

            <ul className="space-y-3">
              {phase.items.map((item) => {
                const isDone = Boolean(checked[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-pressed={isDone}
                      className={`w-full text-left flex items-start gap-3.5 p-4 rounded-xl border transition ${
                        isDone
                          ? 'bg-[#F5C542]/10 border-[#F5C542]/40'
                          : 'bg-[#0B0C10] border-white/[0.06] hover:border-white/20'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                          isDone
                            ? 'bg-[#F5C542] border-[#F5C542] text-black'
                            : 'border-zinc-600 bg-black'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                      <span className="space-y-1">
                        <span
                          className={`block text-sm font-semibold ${
                            isDone ? 'text-[#F5C542] line-through' : 'text-white'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs text-[#9CA3AF] leading-relaxed">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {/* Minimalist FAQ Accordion */}
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white text-center">
          Quick Preparation Answers
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-[#12141A] border border-white/[0.08] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-serif">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#F5C542] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed border-t border-white/[0.06] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
