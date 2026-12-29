'use client';
import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import Link from 'next/link';
import { shrinkImage } from '@/lib/shrinkImage';

function ConfirmPaymentContent() {
  const token = useSearchParams().get('token') || '';
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append('token', token);
    setSubmitting(true);
    setError('');
    try {
      const file = await shrinkImage(formData.get('receipt'));
      formData.set('receipt', file);
      const res = await fetch('/api/order/confirm-payment/', { method: 'POST', body: formData });
      if (res.status === 413) throw new Error('That file is too large to upload. Please use a smaller one.');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Unable to submit your receipt right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12 flex items-center justify-center">
      <div className="max-w-md w-full bg-zinc-900 border border-amber-500/30 rounded-xl p-8 shadow-2xl text-center">
        <h1 className="text-2xl font-bold text-amber-400 mb-2">Confirm Payment Receipt</h1>
        <p className="text-zinc-400 text-sm mb-6">Send us your receipt so we can match your payment to your booking.</p>

        {submitted ? (
          <div className="space-y-4">
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-1">Receipt Submitted Successfully!</h3>
              <p className="text-sm">We will confirm your booking once the payment has cleared.</p>
            </div>
            <Link href="/" className="inline-block bg-amber-500 text-black font-bold px-6 py-2.5 rounded-lg mt-4">
              Return Home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label htmlFor="receipt-name" className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Your Full Name</label>
              <input id="receipt-name" name="name" type="text" required className="w-full bg-black border border-zinc-700 rounded p-2.5 text-white text-sm" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="receipt-ref" className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Transaction Reference / Receipt Number</label>
              <input id="receipt-ref" name="transactionRef" type="text" required className="w-full bg-black border border-zinc-700 rounded p-2.5 text-white text-sm" placeholder="OSKO Ref #123456" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1" htmlFor="receipt-file">Upload Receipt (JPG, PNG, WebP or PDF, max 5MB)</label>
              <input 
                type="file" 
                required 
                id="receipt-file"
                name="receipt"
                accept="image/jpeg,image/png,image/webp,application/pdf"
                className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-black hover:file:bg-amber-600" 
              />
            </div>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button type="submit" disabled={submitting} className="disabled:opacity-50 w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition mt-4">
              {submitting ? 'Sending...' : 'Submit Payment Proof'}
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
