'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/tracking';

/** Google Tag Manager container (Kashmir Holiday Lab – cab landing page). Override with NEXT_PUBLIC_GTM_ID. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-KNZWBHPQ';

/**
 * Google tag for <head> – placed first in <head> on every page, as Google asks.
 * Sets up dataLayer + gtag(), then loads the GTM container.
 */
export function GTMHead() {
  if (!GTM_ID) return null;
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`,
        }}
      />
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
    </>
  );
}

/** Captures gclid / gbraid / wbraid / UTM params for lead attribution. */
export default function Analytics() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}

/** GTM fallback for visitors with JavaScript disabled (first thing in <body>). */
export function GTMNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
