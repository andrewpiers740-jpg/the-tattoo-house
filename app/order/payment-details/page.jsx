'use client';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { money } from '@/lib/order';

function PaymentDetailsContent() {
  const token = useSearchParams().get('token') || '';
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/order/payment-details/?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!active) return;
        if (res.ok) setPayment(data);
        else setError(data.error);
      })
      .catch(() => active && setError('Unable to load payment details right now.'));
    return () => {
      active = false;
    };
  }, [token]);

  const copy = async (value, index) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // Clipboard access can be blocked; the value stays on screen to copy by hand.
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12">
      <div className="max-w-2xl mx-auto bg-zinc-900 border border-amber-500/30 rounded-xl p-6 sm:p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-amber-400 text-center mb-6">Payment Details</h1>

        {error ? (
          <p role="alert" className="text-center text-sm text-zinc-300">
            {error} Please contact us on {SITE.phone} or {SITE.email}.
          </p>
        ) : !payment ? (
          <p className="text-center text-sm text-zinc-400">Loading payment details...</p>
        ) : (
          <div className="space-y-6">
            <p className="text-center text-sm text-zinc-400">
              Booking <span className="text-white font-mono font-bold">{payment.reference}</span> &bull; Amount due{' '}
              <span className="text-white font-bold">{money(payment.amount)} AUD</span>
            </p>
            <div className="space-y-3 font-mono text-sm">
              {payment.fields.map((field, index) => (
                <div key={index} className="flex justify-between items-center gap-3 bg-black/50 p-3 rounded border border-zinc-800">
                  <div className="min-w-0">
                    <span className="text-zinc-400 block text-xs">{field.label}</span>
                    <span className="text-white break-all">{field.value}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(field.value, index)}
                    aria-label={`Copy ${field.label}`}
                    className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-4 min-h-[44px] rounded text-xs transition shrink-0"
                  >
                    {copiedIndex === index ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
            {payment.status === 'receipt-received' ? (
              <p className="text-center text-sm text-emerald-300">We have your receipt and will confirm once the payment clears.</p>
            ) : (
              <div className="text-center">
                <Link
                  href={`/order/confirm-payment/?token=${encodeURIComponent(token)}`}
                  className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg transition"
                >
                  I Have Paid &rarr; Upload Receipt
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentDetailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading payment details...</div>}>
      <PaymentDetailsContent />
    </Suspense>
  );
}
