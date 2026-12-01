'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, CalendarDays, Car, CircleCheck, Mail, MapPin, Phone, PhoneCall, Route, Users } from 'lucide-react';
import { site, whatsappLink } from '@/config/site';
import { CallLink } from './ui/Actions';
import { WhatsAppIcon } from './ui/BrandIcons';
import { pushEvent } from '@/lib/tracking';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
}

const STEPS = [
  { icon: CircleCheck, title: 'Enquiry received', text: 'Your trip details have reached our team.' },
  { icon: PhoneCall, title: 'We call you back', text: 'A team member calls or WhatsApps you with the fare.' },
  { icon: Car, title: 'Confirm your cab', text: 'Happy with the quote? We confirm your vehicle and driver.' },
];

export default function ThankYouContent() {
  const [lead, setLead] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('kcr_last_enquiry');
      if (raw) setLead(JSON.parse(raw));
    } catch {}
  }, []);

  const firstName = lead?.name?.trim().split(' ')[0];
  const waMessage = lead
    ? `Hi, I just sent an enquiry on your website.\nName: ${lead.name}\n${lead.pickup || lead.drop ? `Route: ${[lead.pickup, lead.drop].filter(Boolean).join(' → ')}\n` : ''}${lead.travelDate ? `Date: ${lead.travelDate}\n` : ''}Vehicle: ${lead.vehicle}`
    : undefined;

  const summary = lead
    ? [
        (lead.pickup || lead.drop) && { icon: MapPin, label: 'Route', value: [lead.pickup, lead.drop].filter(Boolean).join(' → ') },
        lead.travelDate && { icon: CalendarDays, label: 'Travel date', value: formatDate(lead.travelDate) },
        { icon: Mail, label: 'Email', value: lead.email },
        { icon: Car, label: 'Vehicle', value: lead.vehicle },
        { icon: Users, label: 'Passengers', value: lead.passengers },
        lead.service && lead.service !== 'Quote request' && { icon: Route, label: 'Service', value: lead.service },
      ].filter((r) => r && r.value)
    : [];

  return (
    <div className="container-lux max-w-2xl">
      <div className="card overflow-hidden border-[#f1dccb] shadow-[0_24px_60px_-28px_rgba(15,23,42,0.45)]">
        {/* Hero */}
        <div className="flex flex-col items-center px-5 pt-9 pb-7 text-center sm:px-10">
          <span className="relative grid size-16 place-items-center rounded-full bg-green-50 text-green-600 ring-8 ring-green-50/60">
            <CircleCheck className="size-9" aria-hidden="true" />
          </span>
          <p className="mt-5 text-[0.72rem] font-bold tracking-[0.14em] text-green-700 uppercase">Enquiry sent successfully</p>
          <h1 className="mt-2 text-[1.75rem] leading-tight font-extrabold tracking-tight text-ink sm:text-4xl">
            Thank you{firstName ? `, ${firstName}` : ''}!
          </h1>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
            We have received your enquiry. Our team will contact you
            {lead?.phone ? (
              <>
                {' '}
                on <strong className="text-ink">{lead.phone}</strong>
              </>
            ) : null}{' '}
            shortly with the fare and vehicle details.
          </p>
        </div>

        {/* Summary */}
        {summary.length > 0 && (
          <div className="mx-5 mb-6 rounded-xl border border-line bg-cream/70 p-4 sm:mx-10">
            <p className="text-[0.72rem] font-bold tracking-[0.1em] text-muted uppercase">Your enquiry</p>
            <dl className="mt-3 grid gap-x-4 gap-y-3 sm:grid-cols-2">
              {summary.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[0.7rem] text-muted">{label}</dt>
                    <dd className="truncate text-[0.86rem] font-semibold text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Next steps */}
        <div className="border-t border-line bg-white px-5 py-6 sm:px-10">
          <p className="text-[0.72rem] font-bold tracking-[0.1em] text-muted uppercase">What happens next</p>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-3 sm:flex-col sm:gap-2">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-green-600 text-white' : 'bg-accent-tint text-accent-text'}`}>
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.88rem] font-bold text-ink">{title}</p>
                  <p className="mt-0.5 text-[0.8rem] leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Actions */}
        <div className="border-t border-line bg-cream/60 px-5 py-6 text-center sm:px-10">
          <p className="text-[0.86rem] font-semibold text-ink">Need a faster reply? Talk to us now</p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <CallLink location="thank_you" className="btn btn-navy w-full">
              <Phone className="size-4" aria-hidden="true" /> Call {site.phone.display}
            </CallLink>
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushEvent('whatsapp_click', { click_location: 'thank_you' })}
              className="btn btn-whatsapp w-full"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp us
            </a>
          </div>
          <a href="/" className="mt-5 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-muted hover:text-accent-text">
            <ArrowLeft className="size-3.5" aria-hidden="true" /> Back to home
          </a>
        </div>
      </div>
    </div>
  );
}
