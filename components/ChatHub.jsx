'use client';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE } from '@/src/config/site';

export default function ChatHub() {
  const waUrl = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi The Tattoo House, I have an enquiry about tattoo bookings / supplies.")}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a 
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition hover:scale-110"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
