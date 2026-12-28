'use client';
import { useState } from 'react';
import { SITE } from '@/src/config/site';
import { Gift, Check } from 'lucide-react';
import Link from 'next/link';

export default function GiftCardsPage() {
  const [amount, setAmount] = useState(100);
  const [requested, setRequested] = useState(false);

  const handleRequest = (e) => {
    e.preventDefault();
    setRequested(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-zinc-300">
      <div className="text-center mb-12">
        <Gift className="w-12 h-12 text-amber-400 mx-auto mb-3" />
        <h1 className="text-4xl font-extrabold text-white mb-3">Digital Studio Gift Vouchers</h1>
        <p className="text-zinc-400 text-sm">Give the ultimate gift of custom tattoo art or professional body piercing at {SITE.name}.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl space-y-6">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 uppercase mb-3">Select Gift Voucher Amount (AUD)</label>
          <div className="grid grid-cols-4 gap-4">
            {[50, 100, 250, 500].map(val => (
              <button 
                key={val}
                type="button"
                onClick={() => setAmount(val)}
                className={`py-3 rounded-xl font-bold text-sm transition ${amount === val ? 'bg-amber-500 text-black' : 'bg-black border border-zinc-700 text-white hover:border-amber-500'}`}
              >
                ${val}
              </button>
            ))}
          </div>
        </div>

        {requested ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-6 rounded-xl text-center space-y-2">
            <h3 className="font-bold text-lg">Gift Voucher Request Logged!</h3>
            <p className="text-xs">We will email you the payment details and digital voucher code for ${amount} AUD.</p>
          </div>
        ) : (
          <form onSubmit={handleRequest} className="bg-black/50 p-6 rounded-xl border border-zinc-800 space-y-4">
            <h3 className="text-lg font-bold text-white">Voucher Summary (${amount}.00 AUD)</h3>
            <p className="text-xs text-zinc-400">Valid for 3 years from date of purchase. Redeemable for any tattoo session or piercing appointment.</p>
            <button 
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition"
            >
              Request Voucher (${amount} AUD)
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
