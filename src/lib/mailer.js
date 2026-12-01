import nodemailer from 'nodemailer';

/**
 * Sends enquiry e-mails through Gmail SMTP using a Gmail "App Password".
 * Env: GMAIL_USER, GMAIL_APP_PASSWORD, ENQUIRY_TO (defaults to GMAIL_USER).
 */

let transporter;

export function mailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        // App passwords are shown with spaces ("abcd efgh ijkl mnop") – strip them.
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, ''),
      },
    });
  }
  return transporter;
}

const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', weekday: 'short' });
}

const routeText = (l) => (l.pickup || l.drop ? [l.pickup, l.drop].filter(Boolean).join(' → ') : '');

export async function sendEnquiryMail(lead) {
  const route = routeText(lead);
  const to = process.env.ENQUIRY_TO || process.env.GMAIL_USER;
  const phone10 = lead.phone.replace(/^(?:\+?91|0)/, '');
  const waLink = `https://wa.me/91${phone10}`;
  const submitted = new Date(lead.submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

  const rows = [
    ['Name', lead.name],
    ['Phone', lead.phone],
    ['Service', lead.service],
    ['Pickup', lead.pickup || '—'],
    ['Drop', lead.drop || '—'],
    ['Travel date', formatDate(lead.travelDate) || '—'],
    ['Return date', formatDate(lead.returnDate) || '—'],
    ['Vehicle', lead.vehicle],
    ['Passengers', lead.passengers],
  ];
  const source = [
    ['Received', `${submitted} IST`],
    ['Lead ID', lead.leadId],
    ['Page', lead.pageUrl],
    ['Google Ads click (gclid)', lead.gclid],
    ['UTM', [lead.utm_source, lead.utm_medium, lead.utm_campaign, lead.utm_term].filter(Boolean).join(' / ')],
    ['Referrer', lead.referrer],
  ].filter(([, v]) => v);

  const tr = ([k, v]) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#64748b;font-size:13px;white-space:nowrap">${esc(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#0f172a;font-size:14px;font-weight:600">${esc(v)}</td></tr>`;

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;background:#fff;border:1px solid #eee;border-radius:12px;overflow:hidden">
  <div style="background:#ea580c;color:#fff;padding:16px 20px">
    <div style="font-size:12px;letter-spacing:1px;text-transform:uppercase;opacity:.9">New website enquiry</div>
    <div style="font-size:20px;font-weight:700;margin-top:4px">${esc(route || lead.vehicle)}</div>
  </div>
  <table style="width:100%;border-collapse:collapse">${rows.map(tr).join('')}</table>
  <div style="padding:16px 20px">
    <a href="tel:${esc(lead.phone)}" style="display:inline-block;background:#0f172a;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;font-size:14px;margin-right:8px">Call ${esc(lead.name.split(' ')[0])}</a>
    <a href="${esc(waLink)}" style="display:inline-block;background:#25d366;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:700;font-size:14px">WhatsApp</a>
  </div>
  <table style="width:100%;border-collapse:collapse;background:#fafafa">${source.map(tr).join('')}</table>
</div>`;

  const text = [...rows, ...source].map(([k, v]) => `${k}: ${v}`).join('\n');

  await getTransporter().sendMail({
    from: `"Website Enquiry" <${process.env.GMAIL_USER}>`,
    to,
    subject: `New Enquiry: ${lead.name} – ${route || lead.vehicle}${lead.travelDate ? ` (${formatDate(lead.travelDate)})` : ''}`,
    text,
    html,
  });
}
