'use client';

/** Opens the quote popup (QuoteModal), optionally prefilled with pickup / drop / vehicle / service. */
export const QUOTE_EVENT = 'kcr:open-quote';

export function openQuote(prefill = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: prefill }));
}
