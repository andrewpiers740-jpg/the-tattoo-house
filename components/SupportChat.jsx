'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const FALLBACK_MS = 8000;
const EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'];

const PATHS = {
  chat: ['M7.9 20A9 9 0 1 0 4 16.1L2 22z'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  headset: [
    'M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z',
    'M21 16v2a4 4 0 0 1-4 4h-5',
  ],
  phone: [
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  ],
  mail: [
    'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    'm22 6-10 7L2 6',
  ],
  truck: [
    'M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2',
    'M15 18H9',
    'M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14',
    'M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
    'M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  ],
  card: ['M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z', 'M2 10h20'],
  help: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20', 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3', 'M12 17h.01'],
};

function Icon({ name, size = 16 }) {
  return (
    <svg
      className="sc-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {(PATHS[name] || []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export default function SupportChat({ siteName, phoneDigits, phoneDisplay, emailEncoded, tawk, quick }) {
  const pathname = usePathname();
  const isAdmin = Boolean(pathname?.startsWith('/admin'));
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState(null);
  const [tawkReady, setTawkReady] = useState(false);
  const [online, setOnline] = useState(false);

  // tawk.to: loaded once, late, and kept hidden until the visitor asks for live chat.
  useEffect(() => {
    if (isAdmin || !tawk?.propertyId) return undefined;
    const src = `https://embed.tawk.to/${tawk.propertyId}/${tawk.widgetId || 'default'}`;
    const hide = () => {
      try {
        window.Tawk_API.hideWidget();
      } catch {
        /* not ready yet */
      }
    };
    const ready = () => {
      setTawkReady(true);
      try {
        setOnline(window.Tawk_API.getStatus() === 'online');
      } catch {
        /* stay offline */
      }
    };

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_API.onBeforeLoad = hide;
    window.Tawk_API.onLoad = () => {
      hide();
      ready();
    };
    window.Tawk_API.onStatusChange = (status) => setOnline(status === 'online');
    window.Tawk_API.onChatMaximized = () => setOpen(false);
    window.Tawk_API.onChatMinimized = hide;

    // Script already on the page (visitor moved between pages): reuse it.
    if (document.querySelector(`script[src="${src}"]`)) {
      if (window.Tawk_API.hideWidget) ready();
      return undefined;
    }

    let started = false;
    let timer;
    const cleanup = () => {
      window.removeEventListener('load', arm);
      EVENTS.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);
    };
    function load() {
      if (started) return;
      started = true;
      cleanup();
      window.Tawk_LoadStart = new Date();
      const s = document.createElement('script');
      s.async = true;
      s.src = src;
      s.charset = 'UTF-8';
      s.setAttribute('crossorigin', '*');
      document.head.appendChild(s);
    }
    function arm() {
      EVENTS.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
      timer = setTimeout(load, FALLBACK_MS);
    }
    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });
    return cleanup;
  }, [isAdmin, tawk?.propertyId, tawk?.widgetId]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (isAdmin) return null;

  const wa = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hi ${siteName}, I have a question.`)}`;
  const email = emailEncoded.replace(/&#64;/g, '@').replace(/&#46;/g, '.');
  const openTawk = () => {
    try {
      window.Tawk_API.showWidget();
      window.Tawk_API.maximize();
    } catch {
      /* tawk.to unavailable */
    }
  };

  return (
    <div className="sc">
      {open && (
        <section aria-label="Customer support" className="sc-panel">
          <div className="sc-head">
            <div className="sc-head-title">
              <Icon name="headset" size={18} />
              <div>
                <p className="sc-name">{siteName} support</p>
                <p className="sc-sub">Message us any time</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close support" className="sc-x">
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="sc-body">
            <p className="sc-hello">Hi! How can we help? Pick a topic or message us directly.</p>
            <ul className="sc-topics">
              {quick.map((x, i) => (
                <li key={x.q}>
                  <button
                    type="button"
                    onClick={() => setPick(pick === i ? null : i)}
                    aria-expanded={pick === i}
                    className="sc-topic"
                  >
                    <Icon name={x.icon} />
                    {x.q}
                  </button>
                  {pick === i && (
                    <p className="sc-answer">
                      {x.a}{' '}
                      <Link href={x.href} onClick={() => setOpen(false)}>
                        Read more
                      </Link>
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <div className="sc-actions">
              {tawkReady && (
                <button type="button" onClick={openTawk} className="sc-btn sc-btn--primary sc-wide">
                  <Icon name="chat" />
                  Live chat
                  {online && <span className="sc-dot" aria-hidden="true" />}
                </button>
              )}
              <a href={wa} target="_blank" rel="noopener noreferrer" className="sc-btn">
                <Icon name="chat" />
                WhatsApp
              </a>
              <a href={`tel:+${phoneDigits}`} className="sc-btn" aria-label={`Call ${phoneDisplay}`}>
                <Icon name="phone" />
                Call
              </a>
              <a href={`mailto:${email}`} className="sc-btn sc-wide">
                <Icon name="mail" />
                {email}
              </a>
            </div>
          </div>
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close support chat' : 'Open support chat'}
        className="sc-fab"
      >
        <Icon name={open ? 'close' : 'chat'} size={24} />
      </button>
    </div>
  );
}
