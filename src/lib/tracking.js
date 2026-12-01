'use client';

/**
 * Google Tag Manager dataLayer helpers + ad click / UTM attribution capture.
 * Events: generate_lead, form_start, form_submit, whatsapp_click, phone_call_click, select_vehicle
 */

export const ATTRIBUTION_KEYS = [
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];

const STORE_KEY = 'kcr_attribution';
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000; // Google Ads click window
let memoryStore = null;

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage blocked – keep in memory */
  }
}

export function pushEvent(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Fires an event only once per page load for the given key (prevents duplicate firing). */
const firedOnce = new Set();
export function pushEventOnce(key, event, params) {
  if (firedOnce.has(key)) return;
  firedOnce.add(key);
  pushEvent(event, params);
}

/**
 * Reads attribution params from the URL. New ad-click params replace stored ones
 * (last paid click wins); otherwise stored values are kept for up to 90 days.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const fromUrl = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = params.get(k);
    if (v) fromUrl[k] = v.slice(0, 300);
  }

  let stored = memoryStore;
  if (!stored) {
    try {
      stored = JSON.parse(safeGet(STORE_KEY) || 'null');
    } catch {
      stored = null;
    }
  }
  if (stored && Date.now() - (stored.captured_at || 0) > MAX_AGE_MS) stored = null;

  if (Object.keys(fromUrl).length) {
    stored = {
      ...fromUrl,
      landing_page: window.location.pathname + window.location.search,
      referrer: document.referrer || '',
      captured_at: Date.now(),
    };
    safeSet(STORE_KEY, JSON.stringify(stored));
  }
  memoryStore = stored || {};
  return memoryStore;
}

export function getAttribution() {
  return memoryStore || captureAttribution();
}
