'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { Lock, ShoppingBag, MessageSquare, Send, CheckCircle, Trash2 } from 'lucide-react';
import { parsePaymentDetail } from '@/lib/order';

export default function AdminPage() {
  const [passcode, setPasscode] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [orders, setOrders] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');

  // Payment composer state
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [paymentBlob, setPaymentBlob] = useState(
    `Bank: National Australia Bank (NAB)\nAccount Name: The Tattoo House QLD\nBSB: 064-486\nAccount Number: 1092 8493\nPayID: ${SITE.email}\nReference: TAT-XXXX`
  );
  const [sendingPayment, setSendingPayment] = useState(false);

  // Enquiry reply state
  const [selectedEnquiryId, setSelectedEnquiryId] = useState('');
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim()) {
      setAuthenticated(true);
      fetchData(passcode);
    }
  };

  const fetchData = async (code) => {
    setLoading(true);
    try {
      const [ordRes, enqRes] = await Promise.all([
        fetch('/api/admin/orders', { headers: { 'x-admin-passcode': code } }),
        fetch('/api/admin/enquiries', { headers: { 'x-admin-passcode': code } })
      ]);
      const ordData = await ordRes.json();
      const enqData = await enqRes.json();
      if (ordData.orders) setOrders(ordData.orders);
      if (enqData.enquiries) setEnquiries(enqData.enquiries);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendPaymentEmail = async (e) => {
    e.preventDefault();
    if (!selectedOrderId) {
      alert('Select an order first');
      return;
    }
    setSendingPayment(true);
    try {
      const res = await fetch('/api/admin/send-payment-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode
        },
        body: JSON.stringify({ orderId: selectedOrderId, paymentBlob })
      });
      const data = await res.json();
      if (data.success) {
        alert('Payment details email sent successfully!');
      } else {
        alert(data.error || 'Failed to send email');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setSendingPayment(false);
    }
  };

  const handleSendEnquiryReply = async (e) => {
    e.preventDefault();
    if (!selectedEnquiryId || !replyText) {
      alert('Select enquiry and enter reply text');
      return;
    }
    setSendingReply(true);
    try {
      const res = await fetch('/api/admin/reply-enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode
        },
        body: JSON.stringify({ enquiryId: selectedEnquiryId, replyText })
      });
      const data = await res.json();
      if (data.success) {
        alert('Enquiry reply sent successfully!');
        setReplyText('');
        fetchData(passcode);
      } else {
        alert(data.error || 'Failed to reply');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    } finally {
      setSendingReply(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-zinc-900 border border-amber-500/30 rounded-2xl p-8 shadow-2xl text-center">
          <Lock className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Staff Reply Portal</h1>
          <p className="text-zinc-400 text-xs mb-6">Enter admin passcode to access orders, enquiries, and payment composers.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              required
              placeholder="Admin Passcode (default: tattoohouse123)"
              value={passcode}
              onChange={e => setPasscode(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-sm text-white text-center"
            />
            <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition">
              Access Admin Hub
            </button>
          </form>
          <div className="mt-6">
            <Link href="/" className="text-xs text-zinc-500 hover:text-white underline">Return to Homepage</Link>
          </div>
        </div>
      </div>
    );
  }

  const parsedFields = parsePaymentDetail(paymentBlob);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-white">
      <div className="flex justify-between items-center mb-8 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-3xl font-bold text-amber-400">{SITE.name} &bull; Admin Reply Portal</h1>
          <p className="text-xs text-zinc-400 mt-1">Live order & enquiry dispatch hub</p>
        </div>
        <button 
          onClick={() => setAuthenticated(false)}
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-4 py-2 rounded-lg text-xs font-semibold"
        >
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-zinc-800 pb-4">
        <button 
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${activeTab === 'orders' ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-400'}`}
        >
          Orders ({orders.length})
        </button>
        <button 
          onClick={() => setActiveTab('enquiries')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${activeTab === 'enquiries' ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-400'}`}
        >
          Enquiries & Bookings ({enquiries.length})
        </button>
        <button 
          onClick={() => setActiveTab('composer')}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${activeTab === 'composer' ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-400'}`}
        >
          Payment & Reply Composer
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-zinc-500">Loading admin data...</div>
      ) : activeTab === 'orders' ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Customer Orders</h2>
          {orders.length === 0 ? (
            <p className="text-zinc-500 text-sm">No orders recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-xs text-zinc-400 uppercase bg-zinc-900">
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800 text-sm">
                  {orders.map(o => (
                    <tr key={o.id} className="hover:bg-zinc-900/50">
                      <td className="p-3 font-mono text-amber-400 font-bold">{o.id}</td>
                      <td className="p-3">
                        <div className="font-semibold">{o.name}</div>
                        <div className="text-xs text-zinc-400">{o.email} &bull; {o.phone}</div>
                      </td>
                      <td className="p-3 font-bold">${(o.total || 0).toFixed(2)} AUD</td>
                      <td className="p-3">
                        <span className="bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded text-xs">
                          {o.paymentMethod || 'Bank Transfer'}
                        </span>
                      </td>
                      <td className="p-3 text-xs text-zinc-400">{new Date(o.createdAt).toLocaleString()}</td>
                      <td className="p-3">
                        <button 
                          onClick={() => { setSelectedOrderId(o.id); setActiveTab('composer'); }}
                          className="bg-zinc-800 hover:bg-amber-500 hover:text-black px-3 py-1.5 rounded text-xs font-bold transition"
                        >
                          Send Payment Email
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : activeTab === 'enquiries' ? (
        <div className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Customer Enquiries & Bookings</h2>
          {enquiries.length === 0 ? (
            <p className="text-zinc-500 text-sm">No enquiries recorded yet.</p>
          ) : (
            <div className="space-y-4">
              {enquiries.map(e => (
                <div key={e.id} className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl space-y-3">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs uppercase bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded">{e.type}</span>
                        {e.type === 'booking' && e.idVerification?.provided ? (
                          <span className="text-xs bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold px-2 py-0.5 rounded inline-flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            <span>Photo ID Attached</span>
                          </span>
                        ) : e.type === 'booking' ? (
                          <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded">
                            ID Check In Person
                          </span>
                        ) : null}
                      </div>
                      <h4 className="font-bold text-base mt-1.5 break-words">{e.name} ({e.email})</h4>
                      <span className="text-xs text-zinc-400 block">
                        Phone: {e.phone || '—'}
                        {e.artist ? ` • Artist: ${e.artist}` : ''}
                        {e.preferredDate ? ` • Date: ${e.preferredDate}` : ''}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 shrink-0">{new Date(e.createdAt).toLocaleString()}</span>
                  </div>
                  {e.type === 'booking' && (e.service || e.placement || e.size || e.timeSlot) && (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400 bg-black/30 px-3 py-2 rounded border border-zinc-800/80">
                      {e.service && <span><strong className="text-zinc-200">Service:</strong> {e.service}</span>}
                      {e.sessionFormat && <span><strong className="text-zinc-200">Format:</strong> {e.sessionFormat === 'mobile' ? `Mobile (${e.mobileLocation || 'TBC'})` : 'Bundaberg Studio'}</span>}
                      {e.timeSlot && <span><strong className="text-zinc-200">Time:</strong> {e.timeSlot}</span>}
                      {e.placement && <span><strong className="text-zinc-200">Placement:</strong> {e.placement}</span>}
                      {e.size && <span><strong className="text-zinc-200">Size:</strong> {e.size}</span>}
                    </div>
                  )}
                  {e.idVerification?.provided && (
                    <div className="bg-emerald-950/30 border border-emerald-500/25 rounded-lg px-3.5 py-2.5 text-xs text-emerald-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="truncate">
                        <strong className="text-emerald-300">Age Verification ID:</strong> {e.idVerification.fileName} ({e.idVerification.fileSizeLabel || 'Uploaded'})
                      </span>
                      <span className="text-[11px] text-emerald-300/80 shrink-0">
                        Sent to {SITE.email} (not stored in DB)
                      </span>
                    </div>
                  )}
                  <p className="text-sm text-zinc-300 bg-black/40 p-3 rounded border border-zinc-800 break-words">{e.message || e.service}</p>
                  <div className="flex justify-end">
                    <button 
                      onClick={() => { setSelectedEnquiryId(e.id); setActiveTab('composer'); }}
                      className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg text-xs font-bold transition"
                    >
                      Reply to Enquiry
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Payment Details Composer */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
            <h2 className="text-xl font-bold text-amber-400">Payment-Details Composer</h2>
            <p className="text-xs text-zinc-400">Paste real payment info once. It automatically splits into individually copyable rows.</p>
            
            <form onSubmit={handleSendPaymentEmail} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Select Target Order ID</label>
                <select 
                  value={selectedOrderId}
                  onChange={e => setSelectedOrderId(e.target.value)}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-2.5 text-sm text-white"
                >
                  <option value="">-- Choose Order --</option>
                  {orders.map(o => (
                    <option key={o.id} value={o.id}>{o.id} - {o.name} (${(o.total||0).toFixed(2)})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Payment Blob (Editable)</label>
                <textarea 
                  rows={6}
                  value={paymentBlob}
                  onChange={e => setPaymentBlob(e.target.value)}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-sm text-mono text-white"
                />
              </div>

              <div className="bg-black/50 p-4 rounded-lg border border-zinc-800 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase">Live Parsed Preview</span>
                {parsedFields.map((f, i) => (
                  <div key={i} className="flex justify-between text-xs font-mono bg-zinc-900 p-2 rounded">
                    <span className="text-zinc-400">{f.label}:</span>
                    <span className="text-white">{f.value}</span>
                  </div>
                ))}
              </div>

              <button 
                type="submit" 
                disabled={sendingPayment}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition disabled:opacity-50"
              >
                {sendingPayment ? 'Sending Payment Email...' : 'Send Payment Details Email'}
              </button>
            </form>
          </div>

          {/* Enquiry Reply Composer */}
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-4">
            <h2 className="text-xl font-bold text-amber-400">Enquiry Reply Composer</h2>
            <p className="text-xs text-zinc-400">Send professional email responses to bookings and enquiries.</p>
            
            <form onSubmit={handleSendEnquiryReply} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Select Enquiry / Booking</label>
                <select 
                  value={selectedEnquiryId}
                  onChange={e => setSelectedEnquiryId(e.target.value)}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-2.5 text-sm text-white"
                >
                  <option value="">-- Choose Enquiry --</option>
                  {enquiries.map(enq => (
                    <option key={enq.id} value={enq.id}>{enq.id} - {enq.name} ({enq.type})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Reply Message</label>
                <textarea 
                  rows={6}
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  placeholder="Type your professional response here..."
                  className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-sm text-white"
                />
              </div>

              <button 
                type="submit" 
                disabled={sendingReply}
                className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition disabled:opacity-50"
              >
                {sendingReply ? 'Sending Reply...' : 'Send Email Reply'}
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
}
