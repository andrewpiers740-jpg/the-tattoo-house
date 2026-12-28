'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { SITE, ARTISTS, SERVICES } from '@/src/config/site';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Truck, 
  Upload, 
  Check, 
  ArrowLeft, 
  Send, 
  MessageCircle, 
  Sparkles, 
  ShieldCheck,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function BookingPage() {
  // Calendar state
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth()); // 0 - 11
  
  // Default selected date: 5 days ahead
  const defaultDateObj = new Date();
  defaultDateObj.setDate(defaultDateObj.getDate() + 5);
  const [selectedDate, setSelectedDate] = useState(defaultDateObj.toISOString().split('T')[0]);

  // Form state
  const [sessionFormat, setSessionFormat] = useState('studio'); // 'studio' | 'mobile'
  const [mobileLocation, setMobileLocation] = useState('');
  const [sessionTime, setSessionTime] = useState('Morning Session (9:30 AM – 12:00 PM)');
  const [serviceStyle, setServiceStyle] = useState('Black & Grey Realism');
  const [preferredArtist, setPreferredArtist] = useState('No Preference');
  const [placement, setPlacement] = useState('Forearm / Inner Arm');
  const [estimatedSize, setEstimatedSize] = useState('Medium (4 - 7 inches)');
  const [concept, setConcept] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);

  // Calendar calculations
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Generate calendar days with seeded availability status
  const calendarDays = useMemo(() => {
    const days = [];
    const minBookingTime = new Date().getTime() + 5 * 24 * 60 * 60 * 1000; // 5 days ahead

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dateObj = new Date(currentYear, currentMonth, d);
      const dayOfWeek = dateObj.getDay(); // 0 (Sun) to 6 (Sat)
      
      const now = new Date();
      const isPast = dateObj.getTime() < new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const isTooSoon = dateObj.getTime() < minBookingTime;
      const isStudioClosed = dayOfWeek === 0 || dayOfWeek === 3 || dayOfWeek === 6; // Sunday, Wednesday, Saturday closed for walk-ins

      // Deterministic pseudo-random booking block using date string hash
      let hash = 0;
      for (let i = 0; i < dateStr.length; i++) {
        hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
        hash |= 0;
      }
      const isRandomlyBooked = Math.abs(hash) % 7 === 0; // ~14% booked

      const available = !isPast && !isTooSoon && !isStudioClosed && !isRandomlyBooked;

      days.push({
        dayNumber: d,
        dateString: dateStr,
        available
      });
    }
    return days;
  }, [currentYear, currentMonth, daysInMonth]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (uploadedFiles.length + files.length <= 3) {
      setUploadedFiles([...uploadedFiles, ...files]);
    } else {
      alert('Maximum 3 reference files allowed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'booking',
          sessionFormat,
          mobileLocation: sessionFormat === 'mobile' ? mobileLocation : 'Bundaberg Studio',
          date: selectedDate,
          timeSlot: sessionTime,
          service: serviceStyle,
          artist: preferredArtist,
          placement,
          size: estimatedSize,
          message: concept,
          referenceUrl,
          name,
          email,
          phone
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessBooking(data.enquiry);
      } else {
        alert(data.error || 'Failed to submit appointment request.');
      }
    } catch (err) {
      alert('Error submitting appointment: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappMessage = `Hi The Tattoo House, I would like to book a ${serviceStyle} session on ${selectedDate} (${sessionTime}) with ${preferredArtist}. Name: ${name}, Phone: ${phone}.`;
  const whatsappUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen pb-24 selection:bg-[#F5C542] selection:text-black">
      
      {/* Page Top Header & Hero Band */}
      <div className="border-b border-white/10 bg-[#12141A]/50 py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3">
            <div className="text-xs text-[#9CA3AF] tracking-wider">
              <Link href="/" className="hover:text-white transition">Home</Link> &gt; <span className="text-[#F5C542]">BOOK YOUR TATTOO & PIERCING SESSION</span>
            </div>

            <div className="inline-flex items-center gap-2 bg-[#F5C542]/10 border border-[#F5C542]/30 px-3.5 py-1.5 rounded-full text-[#F5C542] text-xs font-bold uppercase tracking-wider">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>LIVE RESERVATION GATEWAY</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-serif">
              BOOK YOUR TATTOO & PIERCING SESSION
            </h1>

            <p className="max-w-3xl text-[#9CA3AF] text-sm leading-relaxed">
              Select your preferred date, session format, placement, and size. Sami Grace Atkins, Mikaela Atkins, and Shannon Cooney review every brief directly within 24–48 hours. Strictly by appointment only — ${SITE.bookingDeposit} AUD deposit required to lock confirmed sessions.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link 
              href="/"
              className="bg-[#12141A] hover:bg-white/10 text-white border border-white/10 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <a 
              href="#booking-form"
              className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#F5C542]/20"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Centered Intro Band */}
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="inline-block bg-[#F5C542]/10 border border-[#F5C542]/30 text-[#F5C542] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          DIRECT STUDIO SCHEDULING
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold uppercase font-serif tracking-wide text-white">
          READY TO START YOUR SESSION?
        </h2>
        <p className="text-[#9CA3AF] text-sm max-w-2xl mx-auto leading-relaxed">
          Tell us about your tattoo or piercing idea, preferred placement, and session requirements. Your request will be reviewed before your appointment is confirmed.
        </p>
      </div>

      {/* Two-Column Booking Grid */}
      <div id="booking-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {successBooking ? (
          <div className="max-w-xl mx-auto bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-10 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
            <h2 className="text-2xl font-bold text-[#F5C542] uppercase font-serif">Appointment Request Received!</h2>
            <p className="text-sm text-zinc-300">Reference: <span className="font-mono font-bold text-white">{successBooking.id}</span></p>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              We have dispatched your brief to our artists. A confirmation email and secure payment link for your <strong className="text-white">${SITE.bookingDeposit} AUD deposit</strong> has been sent to <span className="text-white">{successBooking.email}</span>.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Open WhatsApp Chat</span>
              </a>
              <Link 
                href="/"
                className="bg-[#F5C542] text-black font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center transition"
              >
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column — 3 Stacked Step Cards (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Card 1: CHOOSE SESSION FORMAT */}
              <div className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5C542]/10 text-[#F5C542] flex items-center justify-center font-bold text-sm">1</div>
                  <h3 className="text-base font-bold uppercase tracking-wider text-white font-serif">CHOOSE SESSION FORMAT</h3>
                </div>
                <p className="text-xs text-[#9CA3AF]">
                  Choose whether you will visit our Bundaberg studio or have us travel to your location:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div 
                    onClick={() => setSessionFormat('studio')}
                    className={`p-5 rounded-xl border cursor-pointer transition relative flex flex-col justify-between ${sessionFormat === 'studio' ? 'border-[#F5C542] bg-[#F5C542]/5' : 'border-white/10 bg-black/40 hover:border-white/30'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-bold text-sm text-white">I will come to Studio</span>
                      {sessionFormat === 'studio' && <div className="w-2.5 h-2.5 rounded-full bg-[#F5C542]" />}
                    </div>
                    <span className="text-[11px] text-[#9CA3AF]">Studio Base • 75 Bourbong St, Bundaberg QLD 4670</span>
                  </div>

                  <div 
                    onClick={() => setSessionFormat('mobile')}
                    className={`p-5 rounded-xl border cursor-pointer transition relative flex flex-col justify-between ${sessionFormat === 'mobile' ? 'border-[#F5C542] bg-[#F5C542]/5' : 'border-white/10 bg-black/40 hover:border-white/30'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-bold text-sm text-white">Come over to Me</span>
                      {sessionFormat === 'mobile' && <div className="w-2.5 h-2.5 rounded-full bg-[#F5C542]" />}
                    </div>
                    <span className="text-[11px] text-[#9CA3AF]">Mobile Artist Visit • Australia-wide travel to your home, private suite, or hotel</span>
                  </div>
                </div>

                {/* Sub-info bar */}
                <div className="bg-black/60 border border-white/5 p-4 rounded-xl text-xs text-[#9CA3AF] flex items-center gap-2 mt-3">
                  {sessionFormat === 'studio' ? (
                    <>
                      <MapPin className="w-4 h-4 text-[#F5C542] shrink-0" />
                      <span>Studio Location: <strong className="text-white">75 Bourbong St, Bundaberg QLD 4670</strong></span>
                    </>
                  ) : (
                    <>
                      <Truck className="w-4 h-4 text-[#F5C542] shrink-0" />
                      <div className="flex-1 flex items-center gap-2">
                        <span>Mobile Suburb / Postcode:</span>
                        <input 
                          type="text" 
                          required={sessionFormat === 'mobile'}
                          value={mobileLocation}
                          onChange={e => setMobileLocation(e.target.value)}
                          placeholder="e.g. Surry Hills NSW 2010"
                          className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded text-white text-xs flex-1"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Card 2: SELECT DATE */}
              <div className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F5C542]/10 text-[#F5C542] flex items-center justify-center font-bold text-sm">2</div>
                    <h3 className="text-base font-bold uppercase tracking-wider text-white font-serif">SELECT DATE</h3>
                  </div>
                  
                  {/* Month Switcher */}
                  <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-lg">
                    <button type="button" onClick={handlePrevMonth} className="text-zinc-400 hover:text-white p-1">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-bold text-white min-w-[110px] text-center">
                      {monthNames[currentMonth]} {currentYear}
                    </span>
                    <button type="button" onClick={handleNextMonth} className="text-zinc-400 hover:text-white p-1">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#9CA3AF]">
                  Free days available from 5 days ahead. Select an available date below:
                </p>

                {/* Calendar Grid */}
                <div className="bg-black/40 border border-white/10 p-4 rounded-xl">
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#9CA3AF] mb-2 uppercase">
                    <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: firstDayIndex }).map((_, i) => (
                      <div key={`empty-${i}`} className="p-2" />
                    ))}

                    {calendarDays.map((item) => {
                      const isSelected = selectedDate === item.dateString;
                      return (
                        <button
                          key={item.dateString}
                          type="button"
                          disabled={!item.available}
                          onClick={() => item.available && setSelectedDate(item.dateString)}
                          title={item.available ? `Select ${item.dateString}` : 'Booked / Closed / Unavailable'}
                          className={`p-2.5 rounded-xl flex flex-col items-center justify-center transition relative text-xs font-bold ${
                            isSelected 
                              ? 'bg-[#F5C542] text-black font-extrabold shadow-md' 
                              : item.available 
                                ? 'bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-800' 
                                : 'bg-transparent text-zinc-600 cursor-not-allowed opacity-40'
                          }`}
                        >
                          <span>{item.dayNumber}</span>
                          {item.available && (
                            <span className={`w-1.5 h-1.5 rounded-full mt-1 ${isSelected ? 'bg-black' : 'bg-[#F5C542]'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Footer bar inside card */}
                <div className="flex justify-between items-center bg-black/60 border border-white/5 px-4 py-3 rounded-xl text-xs">
                  <span className="text-[#9CA3AF]">Selected Date:</span>
                  <span className="bg-[#F5C542]/20 text-[#F5C542] font-mono font-bold px-3 py-1 rounded-md">
                    {selectedDate}
                  </span>
                </div>
              </div>

              {/* Card 3: SELECT SESSION TIME */}
              <div className="bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F5C542]/10 text-[#F5C542] flex items-center justify-center font-bold text-sm">3</div>
                  <h3 className="text-base font-bold uppercase tracking-wider text-white font-serif">SELECT SESSION TIME</h3>
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    { id: 'Morning Session (9:30 AM – 12:00 PM)', label: 'Morning Session', time: '9:30 AM – 12:00 PM (2.5 Hrs)', desc: 'Ideal for piercings, fine line, and compact designs.' },
                    { id: 'Afternoon Session (12:00 PM – 2:30 PM)', label: 'Afternoon Session', time: '12:00 PM – 2:30 PM (2.5 Hrs)', desc: 'Ideal for medium forearm, calf, and shoulder compositions.' },
                    { id: 'Full Day Exclusive Immersion', label: 'Full Day Exclusive Immersion', time: 'Extended Session (Custom Hours)', desc: 'Full day sitting for large-scale realism sleeves, chest pieces, and backpieces.' }
                  ].map(slot => (
                    <div 
                      key={slot.id}
                      onClick={() => setSessionTime(slot.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${sessionTime === slot.id ? 'border-[#F5C542] bg-[#F5C542]/5' : 'border-white/10 bg-black/40 hover:border-white/30'}`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">{slot.label}</span>
                          <span className="text-[10px] text-[#F5C542] font-mono">{slot.time}</span>
                        </div>
                        <p className="text-xs text-[#9CA3AF]">{slot.desc}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${sessionTime === slot.id ? 'border-[#F5C542] bg-[#F5C542]' : 'border-zinc-700'}`}>
                        {sessionTime === slot.id && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column — Single Large Form Card (CONSULTATION & CONTACT DETAILS) (5 Cols) */}
            <div className="lg:col-span-5 bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl sticky top-24">
              <h3 className="text-lg font-bold uppercase tracking-wider text-white font-serif border-b border-white/10 pb-3">
                CONSULTATION & CONTACT DETAILS
              </h3>

              {/* Service Category / Style */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Service Category / Style *</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Black & Grey Realism', 
                    'Fine-Line Realism', 
                    'Custom Tattoo Design', 
                    'Colour Realism & Neotraditional', 
                    'Body & Ear Piercing', 
                    'Cover-Ups & Reworks',
                    'Tattoo Removal'
                  ].map(style => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setServiceStyle(style)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition border ${serviceStyle === style ? 'border-[#F5C542] bg-[#F5C542] text-black' : 'border-white/10 bg-black/40 text-zinc-300 hover:border-white/30'}`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Artist */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Preferred Artist (Optional)</label>
                <div className="flex flex-wrap gap-2">
                  {['No Preference', 'Sami Grace Atkins', 'Mikaela Atkins', 'Shannon Cooney'].map(art => (
                    <button
                      key={art}
                      type="button"
                      onClick={() => setPreferredArtist(art)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${preferredArtist === art ? 'border-[#F5C542] bg-[#F5C542]/20 text-[#F5C542]' : 'border-white/10 bg-black/40 text-zinc-400 hover:border-white/30'}`}
                    >
                      {art}
                    </button>
                  ))}
                </div>
              </div>

              {/* Anatomical Body Placement 3x3 Grid */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Anatomical Body Placement *</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'Forearm / Inner Arm', 'Outer Bicep / Shoulder', 'Full Sleeve / Half Sleeve',
                    'Chest / Sternum', 'Ribs / Side Torso', 'Upper Back / Shoulder Blade',
                    'Thigh / Leg', 'Calf / Shin', 'Ear / Facial / Other'
                  ].map(place => (
                    <button
                      key={place}
                      type="button"
                      onClick={() => setPlacement(place)}
                      className={`p-2.5 rounded-lg text-[11px] font-semibold transition border text-center ${placement === place ? 'border-[#F5C542] bg-[#F5C542]/20 text-[#F5C542]' : 'border-white/10 bg-black/40 text-zinc-300 hover:border-white/30'}`}
                    >
                      {place}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimated Size Dropdown */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Estimated Size *</label>
                <select
                  value={estimatedSize}
                  onChange={e => setEstimatedSize(e.target.value)}
                  className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                >
                  <option value="Micro / Tiny (< 2 inches)">Micro / Tiny (&lt; 2 inches)</option>
                  <option value="Small (2 - 4 inches)">Small (2 - 4 inches)</option>
                  <option value="Medium (4 - 7 inches)">Medium (4 - 7 inches)</option>
                  <option value="Large / Half Sleeve (8+ inches)">Large / Half Sleeve (8+ inches)</option>
                  <option value="Full Day Session / Major Piece">Full Day Session / Major Piece</option>
                  <option value="Piercing Only">Piercing Only</option>
                </select>
              </div>

              {/* Concept & Description */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Concept & Description *</label>
                <textarea
                  rows={3}
                  required
                  value={concept}
                  onChange={e => setConcept(e.target.value)}
                  placeholder="Describe your design or piercing idea (subject, mood, placement details, references)..."
                  className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                />
              </div>

              {/* Reference Images / Sketches (Up to 3, Optional) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-semibold uppercase text-white">Reference Images / Sketches (Up to 3)</label>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-[#F5C542] font-mono">{uploadedFiles.length}/3 Uploaded</span>
                </div>
                <div className="flex gap-2">
                  <label className="flex-1 bg-black border border-dashed border-white/20 hover:border-[#F5C542] p-3 rounded-lg text-center cursor-pointer text-xs text-zinc-400 flex items-center justify-center gap-2 transition">
                    <Upload className="w-4 h-4 text-[#F5C542]" />
                    <span>Upload Photo / Sketch / Video</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*,video/*"
                      onChange={handleFileChange}
                      className="hidden" 
                    />
                  </label>
                </div>
                <input 
                  type="url"
                  value={referenceUrl}
                  onChange={e => setReferenceUrl(e.target.value)}
                  placeholder="Or paste image / Pinterest URL..."
                  className="w-full bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#F5C542] outline-none"
                />
              </div>

              {/* Your Contact Information (3-column row) */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <label className="block text-xs font-semibold uppercase text-white">Your Contact Information *</label>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                  />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                  />
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="Phone / Mobile (e.g. 0489 980 653) *"
                    className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                  />
                </div>
              </div>

              {/* What Happens Next? 3 compact bordered step cards */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-[11px] font-bold text-[#F5C542] uppercase tracking-wider block">What Happens Next?</span>
                <div className="grid grid-cols-1 gap-2">
                  <div className="bg-black/40 border border-white/5 p-3 rounded-lg text-xs">
                    <strong className="text-white block">STEP 1: SUBMIT YOUR REQUEST</strong>
                    <span className="text-[#9CA3AF] text-[11px]">Send through your idea, placement, preferred date, and references.</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-3 rounded-lg text-xs">
                    <strong className="text-white block">STEP 2: CONCEPT REVIEW</strong>
                    <span className="text-[#9CA3AF] text-[11px]">Our artists review your request, quote, and mobile/studio requirements.</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-3 rounded-lg text-xs">
                    <strong className="text-white block">STEP 3: CONFIRMATION</strong>
                    <span className="text-[#9CA3AF] text-[11px]">Receive confirmation and payment details for your $300 AUD deposit (Bank Transfer/OSKO, PayID, or Crypto — 10% off crypto, 5% off new clients with code newbie).</span>
                  </div>
                </div>
              </div>

              {/* Footnote */}
              <p className="text-[10px] text-[#9CA3AF] italic leading-relaxed">
                * Submitting this form registers an appointment request. Your booking will be reviewed prior to confirmation.
              </p>

              {/* Submit CTA */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#F5C542]/20 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Appointment...' : 'Submit Appointment Request'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Book / Chat via WhatsApp (+61 489 980 653)</span>
                </a>
              </div>

            </div>

          </form>
        )}
      </div>

    </div>
  );
}
