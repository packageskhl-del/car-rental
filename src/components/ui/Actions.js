'use client';

import { site, whatsappLink } from '@/config/site';
import { pushEvent } from '@/lib/tracking';
import { openQuote } from '@/lib/quote';

/** Click-to-call link that reports phone_call_click to GTM. */
export function CallLink({ children, className, location = 'unknown', ...rest }) {
  return (
    <a
      href={site.phone.href}
      className={className}
      onClick={() => pushEvent('phone_call_click', { click_location: location })}
      {...rest}
    >
      {children}
    </a>
  );
}

/** WhatsApp link that reports whatsapp_click to GTM. */
export function WhatsAppLink({ children, className, message, location = 'unknown', ...rest }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => pushEvent('whatsapp_click', { click_location: location })}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Scrolls to and prefills the booking form. Optionally reports select_vehicle. */
export function QuoteButton({ children, className, prefill, vehicle, location = 'unknown', ...rest }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        if (vehicle) pushEvent('select_vehicle', { vehicle, click_location: location });
        openQuote({ ...(prefill || {}), ...(vehicle ? { vehicle } : {}) });
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
