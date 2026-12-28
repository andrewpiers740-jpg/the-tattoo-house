'use client';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { SITE } from '@/src/config/site';

function PaymentDetailsContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order');
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-12">
      <div className="max-w-2xl mx-auto bg-zinc-900 border border-amber-500/30 rounded-xl p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-amber-400">Secure Payment Instructions</h1>
          <p className="text-zinc-400 mt-2">Order Reference: <span className="text-white font-mono font-bold">{orderId || 'TAT-XXXX'}</span></p>
        </div>

        <div className="space-y-6">
          <div className="bg-black/50 p-5 rounded-lg border border-zinc-800">
            <h3 className="text-lg font-semibold text-amber-300 mb-3">Bank Transfer (OSKO) / PayID</h3>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between items-center bg-zinc-900 p-3 rounded border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-xs">Account Name</span>
                  <span className="text-white">The Tattoo House QLD</span>
                </div>
                <button 
                  onClick={() => copyToClipboard('The Tattoo House QLD', 'name')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded text-xs transition"
                >
                  {copiedField === 'name' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="flex justify-between items-center bg-zinc-900 p-3 rounded border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-xs">BSB & Account Number</span>
                  <span className="text-white">064-486 1092 8493</span>
                </div>
                <button 
                  onClick={() => copyToClipboard('064-486 1092 8493', 'bsb')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded text-xs transition"
                >
                  {copiedField === 'bsb' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="flex justify-between items-center bg-zinc-900 p-3 rounded border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-xs">PayID (Email / Phone)</span>
                  <span className="text-white">book@thetattoohouse.com</span>
                </div>
                <button 
                  onClick={() => copyToClipboard('book@thetattoohouse.com', 'payid')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded text-xs transition"
                >
                  {copiedField === 'payid' ? 'Copied!' : 'Copy'}
                </button>
              </div>

              <div className="flex justify-between items-center bg-zinc-900 p-3 rounded border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-xs">Mandatory Order Reference</span>
                  <span className="text-amber-400 font-bold">{orderId || 'TAT-XXXX'}</span>
                </div>
                <button 
                  onClick={() => copyToClipboard(orderId || 'TAT-XXXX', 'ref')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded text-xs transition"
                >
                  {copiedField === 'ref' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-black/50 p-5 rounded-lg border border-zinc-800">
            <h3 className="text-lg font-semibold text-amber-300 mb-3">Crypto Payment (USDT / BTC)</h3>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between items-center bg-zinc-900 p-3 rounded border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-xs">USDT (TRC20 Wallet)</span>
                  <span className="text-white text-xs break-all">TJHouse8899SecureWalletTetherTRC20QLD</span>
                </div>
                <button 
                  onClick={() => copyToClipboard('TJHouse8899SecureWalletTetherTRC20QLD', 'crypto')}
                  className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-3 py-1 rounded text-xs transition shrink-0 ml-2"
                >
                  {copiedField === 'crypto' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            <p className="text-xs text-zinc-400 mt-2">Enjoy your 10% Crypto payment discount applied to your order total.</p>
          </div>

          <div className="text-center pt-4">
            <Link 
              href={`/order/confirm-payment/?order=${orderId || ''}`}
              className="inline-block bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-3 rounded-lg transition shadow-lg shadow-amber-500/20"
            >
              I Have Paid &rarr; Upload Receipt
            </Link>
            <div className="mt-4">
              <Link href="/" className="text-sm text-zinc-400 hover:text-white underline">
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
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
