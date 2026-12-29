'use client';
import { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [checkingOut, setCheckingOut] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'Bank Transfer',
    shippingMethod: 'Standard AU Post'
  });
  const [submitting, setSubmitting] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= SITE.freeShippingThreshold ? 0 : SITE.flatShippingFee;
  const total = subtotal + shipping;

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: cart,
          shippingFee: shipping,
          shippingMethod: formData.shippingMethod
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessOrder(data.order);
        onClearCart();
      } else {
        alert(data.error || 'Failed to place order');
      }
    } catch (err) {
      alert('Error submitting order: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-zinc-950 border-l border-zinc-800 text-white h-full flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-lg">Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</h2>
          </div>
          <button onClick={onClose} className="p-2 text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {successOrder ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
              <h3 className="text-xl font-bold text-amber-400">Order Placed Successfully!</h3>
              <p className="text-sm text-zinc-300">Order Reference: <span className="font-mono font-bold text-white">{successOrder.id}</span></p>
              <p className="text-xs text-zinc-400">We have sent a confirmation email with secure payment instructions to <strong className="text-white">{successOrder.email}</strong>.</p>
              <button 
                onClick={() => { setSuccessOrder(null); setCheckingOut(false); onClose(); }}
                className="bg-amber-500 text-black font-bold px-6 py-2.5 rounded-lg text-sm mt-4 block w-full"
              >
                Continue Shopping
              </button>
            </div>
          ) : checkingOut ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-amber-400 text-sm uppercase tracking-wider">Checkout Information</h3>
                <button type="button" onClick={() => setCheckingOut(false)} className="text-xs text-zinc-400 underline">Back to Cart</button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-sm text-white" 
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Email Address (Required)</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-sm text-white" 
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-sm text-white" 
                  placeholder="0400 000 000"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Shipping Address (Australia)</label>
                <textarea 
                  required 
                  rows={2}
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-sm text-white" 
                  placeholder="75 Bourbong St, Bundaberg QLD 4670"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Payment Method</label>
                <select 
                  value={formData.paymentMethod}
                  onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded p-2 text-sm text-white"
                >
                  <option value="Bank Transfer">Bank Transfer (OSKO) / PayID</option>
                  <option value="Crypto Payment">Crypto Payment (10% Discount)</option>
                  <option value="In-Studio Cash">In-Studio Cash / Card (Pickup)</option>
                </select>
              </div>

              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg transition mt-4 disabled:opacity-50"
              >
                {submitting ? 'Placing Order...' : `Place Order ($${total.toFixed(2)})`}
              </button>
            </form>
          ) : cart.length === 0 ? (
            <div className="text-center py-16 text-zinc-500">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between bg-zinc-900 p-3 rounded-xl border border-zinc-800">
                  <div className="flex-1 pr-3">
                    <h4 className="font-semibold text-sm text-white">{item.name}</h4>
                    <span className="text-xs text-amber-400">${item.price.toFixed(2)} AUD</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 bg-zinc-800 text-white rounded flex items-center justify-center text-xs"
                    >-</button>
                    <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 bg-zinc-800 text-white rounded flex items-center justify-center text-xs"
                    >+</button>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-zinc-500 hover:text-red-400 ml-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / Summary */}
        {!successOrder && !checkingOut && cart.length > 0 && (
          <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 space-y-3">
            <div className="flex justify-between text-sm text-zinc-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-zinc-400">
              <span>Shipping (Free over ${SITE.freeShippingThreshold})</span>
              <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-zinc-800">
              <span>Total</span>
              <span className="text-amber-400">${total.toFixed(2)} AUD</span>
            </div>
            <button 
              onClick={() => setCheckingOut(true)}
              className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
