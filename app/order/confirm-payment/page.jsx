'use client';
import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import Link from 'next/link';

function ConfirmPaymentContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const [submitted, setSubmitted] = useState(false);
  const [fileAttached, setFileAttached] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12 flex items-center justify-center">
      <div className="max-w-md w-full bg-zinc-900 border border-amber-500/30 rounded-xl p-8 shadow-2xl text-center">
        <h1 className="text-2xl font-bold text-amber-400 mb-2">Confirm Payment Receipt</h1>
        <p className="text-zinc-400 text-sm mb-6">Order Reference: <span className="text-white font-mono font-bold">{orderId || 'TAT-XXXX'}</span></p>

        {submitted ? (
          <div className="space-y-4">
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-1">Receipt Submitted Successfully!</h3>
              <p className="text-sm">Our team will verify your transfer and dispatch your order / confirm your booking shortly.</p>
            </div>
            <Link href="/" className="inline-block bg-amber-500 text-black font-bold px-6 py-2.5 rounded-lg mt-4">
              Return Home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Your Full Name</label>
              <input type="text" required className="w-full bg-black border border-zinc-700 rounded p-2.5 text-white text-sm" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Transaction Reference / Receipt Number</label>
              <input type="text" required className="w-full bg-black border border-zinc-700 rounded p-2.5 text-white text-sm" placeholder="OSKO Ref #123456" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Upload Receipt Screenshot</label>
              <input 
                type="file" 
                required 
                onChange={() => setFileAttached(true)}
                className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-black hover:file:bg-amber-600" 
              />
            </div>
            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition mt-4">
              Submit Payment Proof
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ConfirmPaymentPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading confirmation...</div>}>
      <ConfirmPaymentContent />
    </Suspense>
  );
}
