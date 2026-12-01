'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Car, MapPin, Phone, Route, X } from 'lucide-react';
import BookingForm from './BookingForm';
import { CallLink } from './ui/Actions';
import { QUOTE_EVENT } from '@/lib/quote';
import { site } from '@/config/site';

const AUTO_KEY = 'kcr_enquiry_popup_shown';
const AUTO_OPEN_DELAY = 1500; // ms after page load

/** Enquiry popup: opens automatically once per session, and from every "Enquire" button. */
export default function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState({});
  const [instance, setInstance] = useState(0); // fresh form state per opening
  const lastFocus = useRef(null);
  const panelRef = useRef(null);
  const autoOpened = useRef(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = (e) => {
      autoOpened.current = false;
      lastFocus.current = document.activeElement;
      setPrefill(e.detail || {});
      setInstance((n) => n + 1);
      setOpen(true);
    };
    window.addEventListener(QUOTE_EVENT, onOpen);

    // Auto-open the enquiry popup shortly after the page loads – once per browser session.
    let timer;
    let seen = false;
    try {
      seen = sessionStorage.getItem(AUTO_KEY) === '1';
    } catch {}
    if (!seen) {
      timer = setTimeout(() => {
        try {
          sessionStorage.setItem(AUTO_KEY, '1');
        } catch {}
        setOpen((already) => {
          if (already) return already; // visitor already opened it via a button
          autoOpened.current = true;
          setPrefill({});
          setInstance((n) => n + 1);
          return true;
        });
      }, AUTO_OPEN_DELAY);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener(QUOTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      document.documentElement.style.overflow = '';
      lastFocus.current?.focus?.();
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => {
      // Auto-opened: don't grab focus (avoids the mobile keyboard popping up)
      if (autoOpened.current) {
        panelRef.current?.focus();
        return;
      }
      // focus the first empty field (prefilled ones are skipped)
      const fields = [...(panelRef.current?.querySelectorAll('input:not([tabindex="-1"]), select') || [])];
      (fields.find((el) => !el.value) || fields[0])?.focus();
    }, 120);
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      // keep keyboard focus inside the dialog
      if (e.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), select');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      // also runs when the page changes (e.g. redirect to /thank-you) – never leave scrolling locked
      document.documentElement.style.overflow = '';
    };
  }, [open, close]);

  const context = prefill.vehicle
    ? { icon: Car, text: prefill.vehicle }
    : prefill.pickup || prefill.drop
      ? { icon: MapPin, text: [prefill.pickup, prefill.drop].filter(Boolean).join(' → ') }
      : prefill.service
        ? { icon: Route, text: prefill.service }
        : null;

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-80 flex items-center justify-center p-2.5 sm:p-4" role="presentation">
          <div className="modal-fade absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
            className="modal-pop relative max-h-[calc(100dvh-1.25rem)] w-full overflow-y-auto rounded-2xl bg-white outline-none shadow-2xl sm:max-h-[92dvh] sm:max-w-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-white px-3.5 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
              <div>
                <p className="text-[0.7rem] font-bold tracking-[0.12em] text-accent-text uppercase">Free · No obligation</p>
                <h2 id="quote-modal-title" className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  Send Your Enquiry
                </h2>
                {context && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-accent-tint px-2.5 py-1 text-[0.78rem] font-semibold text-accent-text">
                    <context.icon className="size-3.5" aria-hidden="true" /> {context.text}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close enquiry form"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-sand text-ink transition-colors hover:bg-accent hover:text-white"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Form */}
            <div className="px-3.5 py-4 sm:px-6 sm:py-5">
              <BookingForm key={instance} formId="modal" initial={prefill} singleStep onDone={close} />
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[0.78rem] text-muted">
                Prefer to talk?
                <CallLink location="quote_modal" className="inline-flex items-center gap-1 font-bold text-accent-text hover:underline">
                  <Phone className="size-3.5" aria-hidden="true" /> {site.phone.display}
                </CallLink>
                · Help 24×7
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
