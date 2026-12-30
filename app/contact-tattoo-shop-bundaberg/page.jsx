'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/src/config/site';
import { customerWaLink } from '@/lib/whatsapp';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2, ShieldAlert, ArrowRight, Navigation } from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ success: false, error: null, sent: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ success: false, error: null, sent: false });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus({ success: true, error: null, sent: true });
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: 'General Enquiry',
          message: ''
        });
      } else {
        setStatus({ success: false, error: data.error || 'Failed to submit enquiry. Please try again.', sent: true });
      }
    } catch (err) {
      setStatus({ success: false, error: err.message || 'Network error occurred. Please contact us via phone or WhatsApp.', sent: true });
    } finally {
      setSubmitting(false);
    }
  };

  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `https://${SITE.domain}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact Us',
            item: `https://${SITE.domain}/contact-tattoo-shop-bundaberg/`
          }
        ]
      },
      {
        '@type': 'ContactPage',
        name: 'Contact The Tattoo House',
        description: 'Get in touch with The Tattoo House. Studio visits at 75 Bourbong St, Bundaberg QLD and mobile tattoo & piercing sessions Australia-wide.',
        url: `https://${SITE.domain}/contact-tattoo-shop-bundaberg/`
      },
      {
        '@type': 'TattooParlor',
        name: SITE.name,
        telephone: SITE.phone,
        email: SITE.email,
        url: `https://${SITE.domain}`,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '75 Bourbong St',
          addressLocality: 'Bundaberg',
          addressRegion: 'QLD',
          postalCode: '4670',
          addressCountry: 'AU'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -24.8661,
          longitude: 152.3489
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
            opens: '09:30',
            closes: '14:30'
          }
        ]
      }
    ]
  };

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen selection:bg-[#F5C542] selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      {/* Top Header & Breadcrumb Band */}
      <section className="border-b border-white/[0.08] relative isolate overflow-hidden py-14 lg:py-16">
        <PageBackdrop src="/images/tattoo-shop-bundaberg-books-glasses.webp" alt="Books and glasses on a desk, for contacting a tattoo shop in Bundaberg" fill />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#F5C542] uppercase">
            <Link href="/" className="text-zinc-400 hover:text-white transition">Home</Link>
            <span className="text-zinc-600">&gt;</span>
            <span>CONTACT US</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase font-serif tracking-tight text-white leading-tight">
            Tattoo Shop Bundaberg: Contact The Tattoo House
          </h1>
          <p className="text-[#9CA3AF] text-sm sm:text-base leading-relaxed max-w-2xl">Contact our tattoo shop in Bundaberg about a custom piece, a piercing, the $300 booking deposit or a mobile visit. Send an enquiry or reach us directly.</p>
        </div>
      </section>

      {/* 2-Column Layout */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Studio Details & Live Google Map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Contact Info Card */}
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                  Direct Studio Hub
                </span>
                <h2 className="text-xl sm:text-2xl font-bold uppercase font-serif text-white tracking-wide mt-1">
                  GET IN TOUCH
                </h2>
              </div>

              <div className="space-y-4 text-xs">
                {/* Address */}
                <div className="flex items-start gap-3 pb-4 border-b border-white/[0.06]">
                  <MapPin className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider block font-mono">Flagship Studio Address</span>
                    <p className="text-white font-medium text-sm mt-0.5">{SITE.address}</p>
                    <p className="text-zinc-400 text-[11px] mt-0.5">Central Bundaberg CBD, QLD</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 pb-4 border-b border-white/[0.06]">
                  <Phone className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider block font-mono">Telephone</span>
                    <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`} className="text-white hover:text-[#F5C542] font-semibold text-sm transition mt-0.5 block">
                      {SITE.phone}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Deep Link */}
                <div className="flex items-start gap-3 pb-4 border-b border-white/[0.06]">
                  <MessageSquare className="w-5 h-5 text-[#00B67A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider block font-mono">Instant WhatsApp</span>
                    <a
                      href={customerWaLink('Hi, I would like to ask about an appointment.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#00B67A] font-semibold text-sm transition mt-0.5 block"
                    >
                      +61 489 980 653 (Chat Now &rarr;)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 pb-4 border-b border-white/[0.06]">
                  <Mail className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider block font-mono">Direct Email</span>
                    <a href={`mailto:${SITE.email}`} className="text-white hover:text-[#F5C542] font-semibold text-sm transition mt-0.5 block">
                      {SITE.email}
                    </a>
                  </div>
                </div>

                {/* Studio Hours */}
                <div className="flex items-start gap-3 pb-4 border-b border-white/[0.06]">
                  <Clock className="w-5 h-5 text-[#F5C542] shrink-0 mt-0.5" />
                  <div className="w-full">
                    <span className="text-zinc-400 text-[10px] uppercase tracking-wider block font-mono">Studio Hours</span>
                    <div className="space-y-1 text-xs text-zinc-300 mt-1">
                      <div className="flex justify-between">
                        <span>Mon, Tue, Thu, Fri:</span>
                        <span className="font-mono text-[#F5C542] font-semibold">9:30 AM – 2:30 PM</span>
                      </div>
                      <div className="flex justify-between text-zinc-500">
                        <span>Wednesday:</span>
                        <span className="font-mono uppercase">CLOSED</span>
                      </div>
                      <div className="flex justify-between text-zinc-500">
                        <span>Sat, Sun:</span>
                        <span className="font-mono uppercase">CLOSED</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Appointment-Only Notice */}
                <div className="bg-[#0B0C10] border border-[#F5C542]/30 rounded-xl p-4 space-y-1 text-xs">
                  <span className="text-[#F5C542] font-bold block uppercase text-[10px] tracking-wider">
                    Strictly Appointment-Only Notice
                  </span>
                  <p className="text-zinc-300 leading-relaxed text-[11px]">
                    To maintain sterile clinical standards and uninterrupted artist focus, we operate strictly by appointment only (no walk-ins). Mobile tattoo and piercing services are available Australia-wide with customized travel quotes.
                  </p>
                </div>
              </div>
            </div>

            {/* Live Google Map Embed */}
            <div className="bg-[#12141A] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl space-y-4 p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="font-bold uppercase tracking-wider text-white font-serif">STUDIO LOCATION MAP</span>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=75+Bourbong+St,+Bundaberg+QLD+4670,+Australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5C542] hover:underline flex items-center gap-1 font-semibold text-[11px]"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Get Directions &rarr;</span>
                </a>
              </div>

              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 bg-black">
                <iframe
                  title="The Tattoo House 75 Bourbong St Bundaberg Google Map"
                  src="https://maps.google.com/maps?q=75+Bourbong+St,+Bundaberg+QLD+4670,+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter invert-[0.92] hue-rotate-180 contrast-[1.1] grayscale-[0.2]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Full Contact / Enquiry Form */}
          <div className="lg:col-span-7 bg-[#12141A] border border-white/[0.08] rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5C542] block">
                Direct Communication Gateway
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-white tracking-wide">
                SEND AN ENQUIRY
              </h2>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                All messages are routed directly to our resident artists and studio manager. We review every brief within 24–48 hours.
              </p>
            </div>

            {status.sent && status.success ? (
              <div className="bg-[#0B0C10] border border-[#00B67A]/50 rounded-2xl p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#00B67A]/15 border border-[#00B67A]/30 flex items-center justify-center text-[#00B67A] mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold uppercase font-serif text-white">
                  ENQUIRY SENT SUCCESSFULLY
                </h3>
                <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to The Tattoo House. A confirmation has been dispatched, and our team will respond to your enquiry within 24–48 hours.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <button
                    onClick={() => setStatus({ success: false, error: null, sent: false })}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition"
                  >
                    Send Another Message
                  </button>
                  <Link
                    href="/book-tattoo-studio-near-me/"
                    className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg"
                  >
                    Go to Booking Gateway &rarr;
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status.error && (
                  <div className="bg-red-950/40 border border-red-500/50 rounded-xl p-4 text-xs text-red-200 flex items-center gap-3">
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{status.error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
                      Full Name <span className="text-[#F5C542]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jack Henderson"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 focus:border-[#F5C542] rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none transition"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
                      Email Address <span className="text-[#F5C542]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. jack@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 focus:border-[#F5C542] rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 0412 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 focus:border-[#F5C542] rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none transition"
                    />
                  </div>

                  {/* Subject Dropdown */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
                      Subject / Enquiry Type <span className="text-[#F5C542]">*</span>
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 focus:border-[#F5C542] rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition cursor-pointer"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Tattoo Booking">Tattoo Booking</option>
                      <option value="Piercing Booking">Piercing Booking</option>
                      <option value="Mobile Session Australia-Wide">Mobile Session Australia-Wide</option>
                      <option value="Gift Voucher">Gift Voucher</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300">
                    Your Message / Project Details <span className="text-[#F5C542]">*</span>
                  </label>
                  <textarea
                    rows={6}
                    required
                    placeholder="Tell us about your tattoo ideas, desired placement, piercing queries, or preferred dates..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0B0C10] border border-white/10 focus:border-[#F5C542] rounded-xl p-4 text-xs text-white placeholder-zinc-600 focus:outline-none transition leading-relaxed"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#F5C542] hover:bg-[#e0b238] disabled:opacity-50 text-black font-extrabold py-4 px-6 rounded-xl text-xs uppercase tracking-widest transition shadow-xl shadow-[#F5C542]/20 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'DISPATCHING MESSAGE...' : 'SEND MESSAGE'}</span>
                </button>

                <p className="text-[11px] text-zinc-500 text-center">
                  By submitting this form, you acknowledge our strictly appointment-only policy and $300 AUD deposit standard to lock confirmed sessions.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
