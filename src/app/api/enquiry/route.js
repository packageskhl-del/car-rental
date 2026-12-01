import { NextResponse } from 'next/server';
import { mailConfigured, sendEnquiryMail } from '@/lib/mailer';

export const runtime = 'nodejs';

/**
 * Receives enquiries from every form on the site and delivers them by
 *  - e-mail via Gmail (GMAIL_USER + GMAIL_APP_PASSWORD → ENQUIRY_TO), and/or
 *  - JSON POST to ENQUIRY_WEBHOOK_URL (Google Sheet / CRM), if set.
 * With neither configured it returns 503 NOT_CONFIGURED – the form then
 * tells the visitor to use WhatsApp instead of showing a false success.
 */

const IN_PHONE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const ATTR_KEYS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'landing_page', 'referrer'];

const clean = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: 'BAD_REQUEST' }, { status: 400 });
  }

  // Honeypot filled → silently accept and drop.
  if (clean(body.company)) return NextResponse.json({ ok: true });

  const lead = {
    leadId: clean(body.leadId, 40),
    service: clean(body.service, 120),
    pickup: clean(body.pickup),
    drop: clean(body.drop),
    travelDate: clean(body.travelDate, 10),
    returnDate: clean(body.returnDate, 10),
    vehicle: clean(body.vehicle, 60),
    passengers: Number.parseInt(body.passengers, 10) || 0,
    name: clean(body.name, 100),
    phone: clean(body.phone, 20).replace(/[\s\-().]/g, ''),
    pageUrl: clean(body.pageUrl, 500),
    submittedAt: new Date().toISOString(),
    userAgent: clean(request.headers.get('user-agent') || '', 300),
  };
  const attribution = {};
  for (const k of ATTR_KEYS) attribution[k] = clean(body.attribution?.[k], 500);
  Object.assign(lead, attribution);

  const missing = ['pickup', 'drop', 'travelDate', 'vehicle', 'name'].filter((k) => !lead[k]);
  if (missing.length || lead.passengers < 1 || !IN_PHONE.test(lead.phone)) {
    return NextResponse.json({ ok: false, code: 'VALIDATION', missing }, { status: 422 });
  }

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  const canMail = mailConfigured();
  if (!canMail && !endpoint) {
    return NextResponse.json({ ok: false, code: 'NOT_CONFIGURED' }, { status: 503 });
  }

  const jobs = [];
  if (canMail) jobs.push(sendEnquiryMail(lead));
  if (endpoint) {
    jobs.push(
      fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.ENQUIRY_WEBHOOK_SECRET ? { 'X-Webhook-Secret': process.env.ENQUIRY_WEBHOOK_SECRET } : {}),
        },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(10000),
        cache: 'no-store',
      }).then((res) => {
        if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      }),
    );
  }

  // Success if at least one channel (email or webhook) delivered the lead.
  const results = await Promise.allSettled(jobs);
  results.filter((r) => r.status === 'rejected').forEach((r) => console.error('[enquiry] delivery failed:', r.reason?.message || r.reason));
  if (results.some((r) => r.status === 'fulfilled')) {
    return NextResponse.json({ ok: true, leadId: lead.leadId });
  }
  return NextResponse.json({ ok: false, code: 'UPSTREAM' }, { status: 502 });
}
