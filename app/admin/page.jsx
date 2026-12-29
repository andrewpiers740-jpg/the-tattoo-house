'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { Lock, CheckCircle, AlertCircle } from 'lucide-react';
import { parsePaymentDetail } from '@/lib/order';

export default function AdminPage() {
  const [passcode, setPasscode] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [storageConfigured, setStorageConfigured] = useState(true);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('enquiries');

  // Payment composer state
  const [selectedBookingId, setSelectedBookingId] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(String(SITE.bookingDeposit));
  const [paymentBlob, setPaymentBlob] = useState('');
  const [sendingPayment, setSendingPayment] = useState(false);

  // Enquiry reply state
  const [selectedEnquiryId, setSelectedEnquiryId] = useState('');
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim()) {
      fetchData(passcode);
    }
  };

  const fetchData = async (code) => {
    setLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/enquiries/', { headers: { 'x-admin-passcode': code } });
      const data = await res.json();
      if (!res.ok) {
        setAuthenticated(false);
        setLoginError(data.error || 'Unable to sign in.');
        return;
      }
      setEnquiries(data.enquiries);
      setStorageConfigured(data.storageConfigured);
      setAuthenticated(true);
    } catch {
      setLoginError('Unable to reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    setAuthenticated(false);
    setPasscode('');
    setEnquiries([]);
  };

  const handleSendPaymentEmail = async (e) => {
    e.preventDefault();
    if (!selectedBookingId) {
      alert('Select a booking first');
      return;
    }
    setSendingPayment(true);
    try {
      const res = await fetch('/api/admin/send-payment-email/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode
        },
        body: JSON.stringify({ bookingId: selectedBookingId, amount: paymentAmount, paymentBlob })
      });
      const data = await res.json();
      if (data.success) {
        alert('Payment details email sent successfully!');
        fetchData(passcode);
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
      const res = await fetch('/api/admin/reply-enquiry/', {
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
          <p className="text-zinc-400 text-xs mb-6">Enter admin passcode to access enquiries, bookings, and payment composers.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              required
              placeholder="Admin Passcode"
              value={passcode}
              onChange={e => setPasscode(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg p-3 text-sm text-white text-center"
            />
            {loginError && <p role="alert" className="text-xs text-red-300">{loginError}</p>}
            <button type="submit" disabled={loading} className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition disabled:opacity-50">
              {loading ? 'Checking...' : 'Access Admin Hub'}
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
          <p className="text-xs text-zinc-400 mt-1">Bookings, enquiries and payment details</p>
        </div>
        <button 
          onClick={handleSignOut}
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-4 py-2 rounded-lg text-xs font-semibold"
        >
          Sign Out
        </button>
      </div>

      {!storageConfigured && (
        <div role="alert" className="mb-6 flex items-start gap-2 text-xs text-amber-200 bg-amber-950/40 border border-amber-500/40 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Storage is not connected, so enquiries and payment links will be lost on restart. Add the Upstash Redis settings.</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-zinc-800 pb-4">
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
                  {(e.voucherAmount || e.referenceFileNames?.length > 0) && (
                    <p className="text-xs text-zinc-300">
                      {e.voucherAmount ? `Gift voucher: $${e.voucherAmount} AUD. ` : ''}
                      {e.referenceFileNames?.length > 0 ? `Reference images sent by email: ${e.referenceFileNames.join(', ')}` : ''}
                    </p>
                  )}
                  <div className="flex flex-wrap justify-end gap-2">
                    {e.type === 'booking' && (
                      <button
                        onClick={() => {
                          setSelectedBookingId(e.id);
                          setPaymentAmount(String(e.voucherAmount || SITE.bookingDeposit));
                          setActiveTab('composer');
                        }}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition"
                      >
                        {e.status === 'payment-sent' ? 'Resend Payment Details' : 'Send Payment Details'}
                      </button>
                    )}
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
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Select Booking</label>
                <select 
                  value={selectedBookingId}
                  onChange={e => {
                    const booking = enquiries.find(enq => enq.id === e.target.value);
                    setSelectedBookingId(e.target.value);
                    setPaymentAmount(String(booking?.voucherAmount || SITE.bookingDeposit));
                  }}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-2.5 text-sm text-white"
                >
                  <option value="">-- Choose Booking --</option>
                  {enquiries.filter(enq => enq.type === 'booking').map(enq => (
                    <option key={enq.id} value={enq.id}>{enq.id} - {enq.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="payment-amount" className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Amount Due (AUD)</label>
                <input
                  id="payment-amount"
                  type="number"
                  min="1"
                  step="0.01"
                  required
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(e.target.value)}
                  className="w-full bg-black border border-zinc-700 rounded-lg p-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase mb-1">Payment Details (one per line)</label>
                <textarea 
                  rows={6}
                  required
                  placeholder={'Bank: ...\nAccount Name: ...\nBSB: ...\nAccount Number: ...\nReference: ...'}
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
