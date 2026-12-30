'use client';
import { useState, useMemo, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  SITE,
  ARTISTS,
  BOOKED_DATES,
  TOUR_DATES,
  GIFT_VOUCHER_AMOUNTS,
  BOOKING_SERVICE_CATEGORIES,
  BOOKING_PLACEMENTS,
  findBookingServiceByQuery
} from '@/src/config/site';
import { shrinkImage } from '@/lib/shrinkImage';
import { customerWaLink } from '@/lib/whatsapp';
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
  ChevronRight,
  FileText,
  X,
  AlertCircle
} from 'lucide-react';
import PageBackdrop from '@/components/PageBackdrop';

const MAX_ID_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_ID_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

const REFERENCE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_REFERENCE_FILES = 3;
const MIN_NOTICE_DAYS = 5;
const CLOSED_WEEKDAYS = [0, 3, 6]; // Sunday, Wednesday, Saturday

function toDateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// A tour stop opens every day of its visit, including days the studio is closed
function isDateAvailable(date, tour = null) {
  const now = new Date();
  const earliest = new Date(now.getFullYear(), now.getMonth(), now.getDate() + MIN_NOTICE_DAYS);
  const day = toDateString(date);
  const isTourDay = Boolean(tour) && day >= tour.start && day <= tour.end;
  return date >= earliest && (isTourDay || !CLOSED_WEEKDAYS.includes(date.getDay())) && !BOOKED_DATES[day];
}

function findFirstAvailableDate() {
  const now = new Date();
  for (let offset = MIN_NOTICE_DAYS; offset <= 365; offset++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    if (isDateAvailable(date)) return date;
  }
  return null;
}

function findFirstTourDate(tour) {
  if (!tour) return null;
  const date = new Date(`${tour.start}T00:00:00`);
  while (toDateString(date) <= tour.end) {
    if (isDateAvailable(date, tour)) return date;
    date.setDate(date.getDate() + 1);
  }
  return null;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getPlacementGroup(placementValue) {
  const match = BOOKING_PLACEMENTS.find(group => group.items.includes(placementValue));
  return match ? match.group : 'tattoo';
}

function resolveInitialBookingParams(serviceParam, artistParam, typeParam, voucherParam) {
  const matchedService = findBookingServiceByQuery(serviceParam);
  const serviceLower = (serviceParam || '').toLowerCase();

  let initialArtist = 'No Preference';
  if (artistParam) {
    const artistLower = artistParam.trim().toLowerCase();
    const matchedArtist = ARTISTS.find(
      a => a.slug.toLowerCase() === artistLower || a.id === artistLower || a.name.toLowerCase() === artistLower
    );
    if (matchedArtist) initialArtist = matchedArtist.name;
  }

  let initialSize = 'Medium (4 - 7 inches)';
  if (typeParam === 'small') {
    initialSize = 'Small (2 - 4 inches)';
  } else if (typeParam === 'large') {
    initialSize = 'Full Day Session / Major Piece';
  } else if (matchedService?.group === 'piercing') {
    initialSize = 'Piercing Only';
  }

  const initialSessionFormat = serviceLower.includes('mobile tour') ? 'mobile' : 'studio';
  const tour = initialSessionFormat === 'mobile'
    ? TOUR_DATES.find((stop) => serviceLower.includes(stop.city.toLowerCase())) || null
    : null;

  return {
    voucherAmount: GIFT_VOUCHER_AMOUNTS.find((amount) => String(amount) === voucherParam) || null,
    sessionFormat: initialSessionFormat,
    tour,
    serviceStyle: matchedService ? matchedService.label : 'Black & Grey Realism',
    serviceFilter: matchedService ? matchedService.group : 'all',
    placementFilter: matchedService ? matchedService.group : 'all',
    placement: matchedService
      ? matchedService.suggestedPlacement || (matchedService.group === 'piercing' ? '1st Lobe' : 'Forearm / Inner Arm')
      : 'Forearm / Inner Arm',
    preferredArtist: initialArtist,
    estimatedSize: initialSize
  };
}

function BookingFormContent({ initialParams }) {
  // Calendar state
  const [firstAvailable] = useState(findFirstAvailableDate);
  const [firstTourDate] = useState(() => findFirstTourDate(initialParams.tour));
  const initialDate = firstTourDate || firstAvailable;
  const initialMonth = initialDate || new Date();
  const [currentYear, setCurrentYear] = useState(initialMonth.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(initialMonth.getMonth()); // 0 - 11
  const [selectedDate, setSelectedDate] = useState(initialDate ? toDateString(initialDate) : '');

  // Form state
  const [sessionFormat, setSessionFormat] = useState(initialParams.sessionFormat); // 'studio' | 'mobile'
  const [mobileLocation, setMobileLocation] = useState(initialParams.tour?.city || '');
  const activeTour = sessionFormat === 'mobile' && firstTourDate ? initialParams.tour : null;
  const [sessionTime, setSessionTime] = useState('Morning Session (9:30 AM – 12:00 PM)');
  const [serviceFilter, setServiceFilter] = useState(initialParams.serviceFilter); // 'all' | 'tattoo' | 'piercing'
  const [serviceStyle, setServiceStyle] = useState(initialParams.serviceStyle);
  const [preferredArtist, setPreferredArtist] = useState(initialParams.preferredArtist);
  const [placementFilter, setPlacementFilter] = useState(initialParams.placementFilter); // 'all' | 'tattoo' | 'piercing'
  const [placement, setPlacement] = useState(initialParams.placement);
  const [estimatedSize, setEstimatedSize] = useState(initialParams.estimatedSize);
  const [voucherAmount, setVoucherAmount] = useState(initialParams.voucherAmount);
  const [concept, setConcept] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [referenceError, setReferenceError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Optional Age Verification Photo ID state
  const [idFile, setIdFile] = useState(null);
  const [idPreviewUrl, setIdPreviewUrl] = useState(null);
  const [idError, setIdError] = useState('');
  const [isDraggingId, setIsDraggingId] = useState(false);
  const idInputRef = useRef(null);
  const idPreviewUrlRef = useRef(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [successBooking, setSuccessBooking] = useState(null);

  // The form is much taller than the confirmation, so bring the confirmation into view
  useEffect(() => {
    if (!successBooking) return;
    document.getElementById('booking-form')?.scrollIntoView({ block: 'start' });
    document.getElementById('booking-confirmed')?.focus({ preventScroll: true });
  }, [successBooking]);

  // Revoke any active preview object URL on unmount
  useEffect(() => {
    return () => {
      if (idPreviewUrlRef.current) {
        URL.revokeObjectURL(idPreviewUrlRef.current);
        idPreviewUrlRef.current = null;
      }
    };
  }, []);

  // Calendar calculations
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  // Availability comes from studio hours, minimum notice, and BOOKED_DATES in site.js
  const calendarDays = useMemo(() => {
    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(currentYear, currentMonth, d);
      days.push({ dayNumber: d, dateString: toDateString(date), available: isDateAvailable(date, activeTour) });
    }
    return days;
  }, [currentYear, currentMonth, daysInMonth, activeTour]);

  const showDate = (date) => {
    if (!date) return;
    setSelectedDate(toDateString(date));
    setCurrentYear(date.getFullYear());
    setCurrentMonth(date.getMonth());
  };

  const handleFormatChange = (format) => {
    if (format === sessionFormat) return;
    setSessionFormat(format);
    if (initialParams.tour) showDate(format === 'mobile' ? firstTourDate : firstAvailable);
  };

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
    e.target.value = '';
    if (uploadedFiles.length + files.length > MAX_REFERENCE_FILES) {
      setReferenceError(`Please attach no more than ${MAX_REFERENCE_FILES} images.`);
    } else if (files.some((file) => !REFERENCE_TYPES.includes(file.type))) {
      setReferenceError('Please attach JPG, PNG, or WebP images.');
    } else {
      setReferenceError('');
      setUploadedFiles([...uploadedFiles, ...files]);
    }
  };

  const clearIdPreviewUrl = () => {
    if (idPreviewUrlRef.current) {
      URL.revokeObjectURL(idPreviewUrlRef.current);
      idPreviewUrlRef.current = null;
    }
    setIdPreviewUrl(null);
  };

  const validateAndSetIdFile = (file) => {
    if (!file) return;
    setIdError('');
    if (!ALLOWED_ID_TYPES.includes(file.type)) {
      setIdError('Please upload a JPG, PNG, WebP image, or PDF document (max 5MB).');
      if (idInputRef.current) idInputRef.current.value = '';
      return;
    }
    if (file.size > MAX_ID_FILE_SIZE) {
      setIdError('File is too large. Maximum allowed size is 5MB.');
      if (idInputRef.current) idInputRef.current.value = '';
      return;
    }
    clearIdPreviewUrl();
    if (file.type.startsWith('image/')) {
      const nextUrl = URL.createObjectURL(file);
      idPreviewUrlRef.current = nextUrl;
      setIdPreviewUrl(nextUrl);
    }
    setIdFile(file);
  };

  const handleIdInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndSetIdFile(file);
    }
  };

  const handleIdDrop = (e) => {
    e.preventDefault();
    setIsDraggingId(false);
    const files = e.dataTransfer?.files;
    if (!files || files.length === 0) return;
    if (files.length > 1) {
      setIdError('Please attach only 1 ID file.');
      return;
    }
    validateAndSetIdFile(files[0]);
  };

  const handleIdRemove = () => {
    clearIdPreviewUrl();
    setIdFile(null);
    setIdError('');
    if (idInputRef.current) idInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const formData = new FormData();
      formData.append('type', 'booking');
      formData.append('sessionFormat', sessionFormat);
      formData.append('mobileLocation', sessionFormat === 'mobile' ? mobileLocation : 'Bundaberg Studio');
      formData.append('date', selectedDate);
      formData.append('timeSlot', sessionTime);
      formData.append('service', serviceStyle);
      formData.append('artist', preferredArtist);
      formData.append('placement', placement);
      formData.append('size', estimatedSize);
      formData.append('message', concept);
      formData.append('referenceUrl', referenceUrl);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('phone', phone);
      if (voucherAmount) formData.append('voucher', String(voucherAmount));
      if (idFile && !voucherAmount) {
        formData.append('idDocument', await shrinkImage(idFile));
      }
      for (const file of uploadedFiles) {
        formData.append('referenceFiles', await shrinkImage(file));
      }

      const res = await fetch('/api/contact/', {
        method: 'POST',
        body: formData
      });
      if (res.status === 413) {
        setSubmitError('Your attachments are too large to upload together. Please remove one or send them on WhatsApp.');
        return;
      }
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccessBooking({
          ...data.enquiry,
          confirmationSent: data.confirmationSent,
          attachmentsLost: data.attachmentsLost
        });
      } else {
        setSubmitError(data.error || 'Failed to submit appointment request. Please try again.');
      }
    } catch (err) {
      setSubmitError('Unable to submit appointment request right now. Please try again or contact us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSelectService = (item, group) => {
    setServiceStyle(item.label);
    setPlacementFilter(group);
    const currentPlacementGroup = getPlacementGroup(placement);
    if (currentPlacementGroup !== group) {
      setPlacement(item.defaultPlacement || (group === 'piercing' ? '1st Lobe' : 'Forearm / Inner Arm'));
    }
    if (group === 'piercing') {
      setEstimatedSize('Piercing Only');
    } else if (estimatedSize === 'Piercing Only') {
      setEstimatedSize('Medium (4 - 7 inches)');
    }
  };

  const visibleServiceGroups = useMemo(() => {
    if (serviceFilter === 'all') return BOOKING_SERVICE_CATEGORIES;
    return BOOKING_SERVICE_CATEGORIES.filter(cat => cat.group === serviceFilter);
  }, [serviceFilter]);

  const visiblePlacementGroups = useMemo(() => {
    if (placementFilter === 'all') return BOOKING_PLACEMENTS;
    return BOOKING_PLACEMENTS.filter(group => group.group === placementFilter);
  }, [placementFilter]);

  const totalVisibleServices = useMemo(
    () => visibleServiceGroups.reduce((sum, cat) => sum + cat.items.length, 0),
    [visibleServiceGroups]
  );

  const totalVisiblePlacements = useMemo(
    () => visiblePlacementGroups.reduce((sum, grp) => sum + grp.items.length, 0),
    [visiblePlacementGroups]
  );

  const whatsappMessage = voucherAmount
    ? `Hi, I would like to buy a $${voucherAmount} AUD gift voucher. Name: ${name}, Phone: ${phone}.`
    : `Hi, I would like to book a ${serviceStyle} session (${placement})${sessionFormat === 'mobile' && mobileLocation ? ` in ${mobileLocation}` : ''} on ${selectedDate} (${sessionTime}) with ${preferredArtist}. Name: ${name}, Phone: ${phone}.`;
  const whatsappUrl = customerWaLink(whatsappMessage);

  return (
    <div className="bg-[#0B0C10] text-white min-h-screen pb-24 selection:bg-[#F5C542] selection:text-black">
      
      {/* Page Top Header & Hero Band */}
      <div className="relative isolate overflow-hidden border-b border-white/10 py-10 px-4 sm:px-8">
        <PageBackdrop src="/images/tattoo-studio-near-me-notebook.webp" alt="Open notebook for planning a visit to a tattoo studio near me" fill />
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
              Book a Tattoo Studio Near Me: Tattoo &amp; Piercing Sessions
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
            <button
              type="button"
              onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#F5C542]/20 cursor-pointer"
            >
              Book Appointment
            </button>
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
      <div id="booking-form" className="scroll-mt-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {successBooking ? (
          <div className="max-w-xl mx-auto bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-10 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
            <h2 id="booking-confirmed" tabIndex={-1} className="text-2xl font-bold text-[#F5C542] uppercase font-serif outline-none">{voucherAmount ? 'Gift Voucher Request Received!' : 'Appointment Request Received!'}</h2>
            <p className="text-sm text-zinc-300">Reference: <span className="font-mono font-bold text-white">{successBooking.id}</span></p>
            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              We will review it within 24–48 hours and email {voucherAmount ? 'payment details for your voucher' : `payment details for your $${SITE.bookingDeposit} AUD deposit`} to <span className="text-white">{successBooking.email}</span>.
              {successBooking.confirmationSent ? ' We have also emailed you a copy of this request.' : ' Please save your reference number.'}
            </p>
            {successBooking.attachmentsLost ? (
              <p role="alert" className="text-[11px] text-amber-200 bg-amber-950/40 border border-amber-500/40 rounded-xl px-4 py-3">
                Your request was saved, but your attachments could not be sent. Please share your reference images on WhatsApp and bring your photo ID on the day.
              </p>
            ) : !voucherAmount && (
              <p className="text-[11px] text-zinc-400 bg-black/40 border border-white/10 rounded-xl px-4 py-3">
                {successBooking.idVerification?.provided
                  ? `Photo ID received (${successBooking.idVerification.fileName}). Please still bring your ID on the day.`
                  : 'No Photo ID uploaded — please bring valid government-issued photo ID on the day of your session.'}
              </p>
            )}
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
            {voucherAmount && (
              <div className="lg:col-span-12 bg-[#12141A] border border-[#F5C542]/40 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-zinc-300">
                  <strong className="text-[#F5C542]">${voucherAmount} AUD gift voucher selected.</strong> Fill in your contact details and add any message for the recipient. No appointment date is needed.
                </p>
                <button type="button" onClick={() => setVoucherAmount(null)} className="min-h-[44px] text-xs text-zinc-300 underline hover:text-white shrink-0">
                  Book an appointment instead
                </button>
              </div>
            )}
            
            {/* Left Column — 3 Stacked Step Cards (7 Cols) */}
            <div className={voucherAmount ? 'hidden' : 'lg:col-span-7 space-y-6'}>
              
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
                    onClick={() => handleFormatChange('studio')}
                    className={`p-5 rounded-xl border cursor-pointer transition relative flex flex-col justify-between ${sessionFormat === 'studio' ? 'border-[#F5C542] bg-[#F5C542]/5' : 'border-white/10 bg-black/40 hover:border-white/30'}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-bold text-sm text-white">I will come to Studio</span>
                      {sessionFormat === 'studio' && <div className="w-2.5 h-2.5 rounded-full bg-[#F5C542]" />}
                    </div>
                    <span className="text-[11px] text-[#9CA3AF]">Studio Base • 75 Bourbong St, Bundaberg QLD 4670</span>
                  </div>

                  <div 
                    onClick={() => handleFormatChange('mobile')}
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
                    <button type="button" onClick={handlePrevMonth} aria-label="Previous month" className="text-zinc-400 hover:text-white p-1">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-bold text-white min-w-[110px] text-center">
                      {monthNames[currentMonth]} {currentYear}
                    </span>
                    <button type="button" onClick={handleNextMonth} aria-label="Next month" className="text-zinc-400 hover:text-white p-1">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#9CA3AF]">
                  {activeTour
                    ? `${activeTour.city} tour stop: ${activeTour.dates}. Select a day during the stop below:`
                    : 'Free days available from 5 days ahead. Select an available date below:'}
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
                          aria-disabled={!item.available}
                          onClick={() => item.available && setSelectedDate(item.dateString)}
                          title={item.available ? `Select ${item.dateString}` : 'Booked / Unavailable'}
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
                    {selectedDate || 'No dates available'}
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
            <div className={`${voucherAmount ? 'lg:col-span-12' : 'lg:col-span-5'} bg-[#12141A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl min-w-0`}>
              <h3 className="text-lg font-bold uppercase tracking-wider text-white font-serif border-b border-white/10 pb-3">
                {voucherAmount ? 'GIFT VOUCHER DETAILS' : 'CONSULTATION & CONTACT DETAILS'}
              </h3>

              <div className={voucherAmount ? 'hidden' : 'space-y-6'}>
              {/* Service Category / Style (Dynamic from src/config/site.js) */}
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-semibold uppercase text-white">Service Category / Style *</label>
                  <span className="text-[11px] font-mono text-[#9CA3AF]">{totalVisibleServices} options</span>
                </div>

                {/* Compact Filter Toggle: All | Tattoo | Piercing */}
                <div
                  role="tablist"
                  aria-label="Filter service categories"
                  className="grid grid-cols-3 gap-1.5 bg-[#0B0C10] border border-white/10 rounded-xl p-1"
                >
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'tattoo', label: 'Tattoo' },
                    { id: 'piercing', label: 'Piercing' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={serviceFilter === tab.id}
                      onClick={() => setServiceFilter(tab.id)}
                      className={`min-h-[44px] rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                        serviceFilter === tab.id
                          ? 'bg-[#F5C542] text-black shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Selected Summary */}
                <div className="bg-[#0B0C10] border border-[#F5C542]/30 rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs min-w-0">
                  <span className="text-[#9CA3AF] shrink-0">Selected:</span>
                  <span className="text-[#F5C542] font-semibold truncate text-right" title={serviceStyle}>{serviceStyle}</span>
                </div>

                {/* Grouped Selectable Pills */}
                <div className="max-h-[300px] overflow-y-auto pr-1 space-y-4 border border-white/5 rounded-xl p-3 bg-[#0B0C10]/60">
                  {visibleServiceGroups.map(category => (
                    <div key={category.id} className="space-y-2">
                      <div className="flex items-center justify-between border-b border-white/10 pb-1">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
                          {category.title}
                        </span>
                        <span className="text-[10px] font-mono text-[#9CA3AF]">
                          {category.items.length}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {category.items.map(item => {
                          const isActive = serviceStyle === item.label;
                          return (
                            <button
                              key={item.slug}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => handleSelectService(item, category.group)}
                              className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold transition border text-left break-words cursor-pointer ${
                                isActive
                                  ? 'border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542] shadow-sm shadow-[#F5C542]/10'
                                  : 'border-white/10 bg-[#12141A] text-zinc-300 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Preferred Artist */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">Preferred Artist (Optional)</label>
                <div className="flex flex-wrap gap-2">
                  {['No Preference', ...ARTISTS.map(a => a.name)].map(art => (
                    <button
                      key={art}
                      type="button"
                      onClick={() => setPreferredArtist(art)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold transition border cursor-pointer ${preferredArtist === art ? 'border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542]' : 'border-white/10 bg-[#0B0C10] text-zinc-300 hover:border-white/30'}`}
                    >
                      {art}
                    </button>
                  ))}
                </div>
              </div>

              {/* Anatomical Body Placement (Dynamic Grouped Grid from src/config/site.js) */}
              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-semibold uppercase text-white">Anatomical Body Placement *</label>
                  <span className="text-[11px] font-mono text-[#9CA3AF]">{totalVisiblePlacements} options</span>
                </div>

                {/* Compact Filter Toggle: All | Tattoo | Piercing */}
                <div
                  role="tablist"
                  aria-label="Filter body placements"
                  className="grid grid-cols-3 gap-1.5 bg-[#0B0C10] border border-white/10 rounded-xl p-1"
                >
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'tattoo', label: 'Tattoo' },
                    { id: 'piercing', label: 'Piercing' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={placementFilter === tab.id}
                      onClick={() => setPlacementFilter(tab.id)}
                      className={`min-h-[44px] rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                        placementFilter === tab.id
                          ? 'bg-[#F5C542] text-black shadow-sm'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Selected Summary */}
                <div className="bg-[#0B0C10] border border-[#F5C542]/30 rounded-lg px-3 py-2 flex items-center justify-between gap-2 text-xs min-w-0">
                  <span className="text-[#9CA3AF] shrink-0">Selected:</span>
                  <span className="text-[#F5C542] font-semibold truncate text-right" title={placement}>{placement}</span>
                </div>

                {/* Grouped Pill Grid */}
                <div className="max-h-[320px] overflow-y-auto pr-1 space-y-4 border border-white/5 rounded-xl p-3 bg-[#0B0C10]/60">
                  {visiblePlacementGroups.map(group => (
                    <div key={group.id} className="space-y-2">
                      <div className="flex items-center justify-between border-b border-white/10 pb-1">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
                          {group.title}
                        </span>
                        <span className="text-[10px] font-mono text-[#9CA3AF]">
                          {group.items.length}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {group.items.map(place => {
                          const isActive = placement === place;
                          return (
                            <button
                              key={`${group.id}-${place}`}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => setPlacement(place)}
                              className={`min-h-[44px] px-2.5 py-2 rounded-lg text-[11px] font-semibold transition border text-center leading-tight break-words cursor-pointer ${
                                isActive
                                  ? 'border-[#F5C542] bg-[#F5C542]/15 text-[#F5C542] shadow-sm shadow-[#F5C542]/10'
                                  : 'border-white/10 bg-[#12141A] text-zinc-300 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              {place}
                            </button>
                          );
                        })}
                      </div>
                    </div>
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
              </div>

              {/* Concept & Description */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-white">{voucherAmount ? 'Message for the Recipient (Optional)' : 'Concept & Description *'}</label>
                <textarea
                  rows={3}
                  required={!voucherAmount}
                  value={concept}
                  onChange={e => setConcept(e.target.value)}
                  placeholder={voucherAmount ? "Recipient's name and a short message..." : 'Describe your design or piercing idea (subject, mood, placement details, references)...'}
                  className="w-full bg-black border border-white/10 rounded-lg p-3 text-sm text-white focus:border-[#F5C542] outline-none"
                />
              </div>

              <div className={voucherAmount ? 'hidden' : 'space-y-6'}>
              {/* Reference Images / Sketches (Up to 3, Optional) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-semibold uppercase text-white">Reference Images / Sketches (Up to 3)</label>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-[#F5C542] font-mono">{uploadedFiles.length}/3 Uploaded</span>
                </div>
                <div className="flex gap-2">
                  <label className="flex-1 bg-black border border-dashed border-white/20 hover:border-[#F5C542] p-3 rounded-lg text-center cursor-pointer text-xs text-zinc-400 flex items-center justify-center gap-2 transition">
                    <Upload className="w-4 h-4 text-[#F5C542]" />
                    <span>Upload Photo / Sketch (JPG, PNG, WebP)</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden" 
                    />
                  </label>
                </div>
                {referenceError && <p role="alert" className="text-xs text-red-300">{referenceError}</p>}
                {uploadedFiles.map((file, index) => (
                  <div key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 text-xs text-zinc-300">
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== index))}
                      aria-label={`Remove ${file.name}`}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center text-zinc-400 hover:text-white shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <input 
                  type="url"
                  value={referenceUrl}
                  onChange={e => setReferenceUrl(e.target.value)}
                  placeholder="Or paste image / Pinterest URL..."
                  className="w-full bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#F5C542] outline-none"
                />
              </div>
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

              <div className={voucherAmount ? 'hidden' : 'space-y-6'}>
              {/* Age Verification — Photo ID (Optional) */}
              <div className="space-y-3 pt-4 border-t border-white/10 min-w-0">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                  <label htmlFor="age-verification-id" className="block text-xs font-bold uppercase tracking-wider text-white leading-snug">
                    AGE VERIFICATION — PHOTO ID (OPTIONAL)
                  </label>
                </div>

                <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                  Upload a clear photo of your government-issued photo ID or driver&apos;s licence for faster check-in. This is optional — if you prefer, our artists can verify your ID in person on the day of your session. (Strict 18+ photo ID required for all tattooing under Queensland law.)
                </p>

                <input
                  id="age-verification-id"
                  ref={idInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  required={false}
                  onChange={handleIdInputChange}
                  className="sr-only"
                />

                {!idFile ? (
                  <label
                    htmlFor="age-verification-id"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingId(true);
                    }}
                    onDragLeave={() => setIsDraggingId(false)}
                    onDrop={handleIdDrop}
                    className={`w-full min-h-[76px] p-4 rounded-xl border border-dashed cursor-pointer transition flex flex-col items-center justify-center text-center gap-1.5 ${
                      isDraggingId
                        ? 'border-[#F5C542] bg-[#F5C542]/10 text-white'
                        : 'border-white/20 bg-[#0B0C10] hover:border-[#F5C542]/80 text-zinc-300'
                    }`}
                  >
                    <Upload className="w-5 h-5 text-[#F5C542]" />
                    <span className="text-xs font-semibold text-white">Upload Photo ID / Driver&apos;s Licence</span>
                    <span className="text-[11px] text-[#9CA3AF]">JPG, PNG, WebP or PDF &bull; Max 5MB &bull; 1 file (Optional)</span>
                  </label>
                ) : (
                  <div className="w-full bg-[#0B0C10] border border-[#F5C542]/40 rounded-xl p-3 flex items-center gap-3 min-w-0">
                    {idPreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={idPreviewUrl}
                        alt="Uploaded Photo ID preview"
                        className="w-14 h-14 rounded-lg object-cover border border-white/15 shrink-0 bg-black"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-lg bg-[#12141A] border border-white/15 flex flex-col items-center justify-center shrink-0 text-[#F5C542]">
                        <FileText className="w-5 h-5" />
                        <span className="text-[9px] font-mono uppercase mt-0.5">PDF</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white truncate" title={idFile.name}>
                        {idFile.name}
                      </p>
                      <p className="text-[11px] text-[#9CA3AF] mt-0.5">
                        {formatFileSize(idFile.size)} &bull; Ready to attach
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleIdRemove}
                      aria-label="Remove uploaded Photo ID"
                      className="min-h-[44px] min-w-[44px] px-3 rounded-lg border border-white/15 bg-[#12141A] hover:border-red-400/60 hover:text-red-300 text-zinc-200 text-xs font-semibold transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}

                {idError && (
                  <div role="alert" className="flex items-start gap-2 text-[11px] text-red-300 bg-red-950/40 border border-red-500/40 rounded-lg px-3 py-2">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{idError}</span>
                  </div>
                )}

                <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
                  Your ID is transmitted securely for age verification only and handled in accordance with our{' '}
                  <Link href="/privacy/" className="text-[#F5C542] hover:underline font-medium">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
              </div>

              {/* What Happens Next? 3 compact bordered step cards */}
              <div className={voucherAmount ? 'hidden' : 'space-y-2 pt-2 border-t border-white/10'}>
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
                {voucherAmount
                  ? '* Submitting this form is a request. We will email payment details, and issue your voucher once payment is received.'
                  : '* Submitting this form registers an appointment request. Your booking will be reviewed prior to confirmation.'}
              </p>

              {submitError && (
                <div role="alert" className="flex items-start gap-2.5 text-xs text-red-200 bg-red-950/40 border border-red-500/50 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[48px] bg-[#F5C542] hover:bg-[#e0b238] text-black font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-[#F5C542]/20 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : voucherAmount ? 'Request Gift Voucher' : 'Submit Appointment Request'}</span>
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

function BookingSearchParamsGate() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service') || '';
  const artistParam = searchParams.get('artist') || '';
  const typeParam = searchParams.get('type') || '';
  const voucherParam = searchParams.get('voucher') || '';

  const initialParams = resolveInitialBookingParams(serviceParam, artistParam, typeParam, voucherParam);
  const formKey = `${serviceParam}|${artistParam}|${typeParam}|${voucherParam}`;

  return <BookingFormContent key={formKey} initialParams={initialParams} />;
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="relative isolate bg-[#0B0C10] text-white min-h-screen py-24 px-4 text-center space-y-4">
          <PageBackdrop src="/images/tattoo-studio-near-me-notebook.webp" alt="Open notebook for planning a visit to a tattoo studio near me" />
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-serif">
            Book a Tattoo Studio Near Me: Tattoo &amp; Piercing Sessions
          </h1>
          <p className="max-w-3xl mx-auto text-[#9CA3AF] text-sm leading-relaxed">
            Choose your date, session format, placement and size, then send your request. An artist reviews every brief within 24–48 hours. Strictly by appointment only — ${SITE.bookingDeposit} AUD deposit required to lock confirmed sessions.
          </p>
          <p className="text-xs font-mono uppercase tracking-widest text-[#F5C542]">
            Loading Booking Gateway...
          </p>
        </div>
      }
    >
      <BookingSearchParamsGate />
    </Suspense>
  );
}
