'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Car, CircleAlert, CircleCheck, Compass, LoaderCircle, Mail, Phone, Plane, Route, User, Users } from 'lucide-react';
import { vehicleOptions } from '@/data/fleet';
import { site, whatsappLink } from '@/config/site';
import { getAttribution, pushEvent, pushEventOnce } from '@/lib/tracking';
import { WhatsAppIcon } from './ui/BrandIcons';

const TABS = [
  { id: 'taxi', label: 'Taxi Service', icon: Car },
  { id: 'airport', label: 'Airport Transfer', icon: Plane },
  { id: 'sightseeing', label: 'Sightseeing', icon: Compass },
  { id: 'tour', label: 'Tour Cab', icon: Route },
];

const EMPTY = {
  // Not shown as fields – only filled when a route/service button opens the popup.
  pickup: '',
  drop: '',
  // Visible fields
  name: '',
  email: '',
  phone: '',
  vehicle: '',
  passengers: '',
  company: '', // honeypot
};

/** Which fields each form shows, in order (also the error-focus order). */
const HERO_FIELDS = ['name', 'email', 'phone'];
const POPUP_FIELDS = ['name', 'phone', 'vehicle', 'passengers'];

// Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6-9.
const IN_PHONE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const normalisePhone = (v) => v.replace(/[\s\-().]/g, '');

function validate(v, fields) {
  const e = {};
  if (fields.includes('name') && v.name.trim().length < 2) e.name = 'Enter your full name';
  if (fields.includes('email') && !EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address';
  if (fields.includes('phone') && !IN_PHONE.test(normalisePhone(v.phone))) e.phone = 'Enter a valid 10-digit mobile number';
  if (fields.includes('vehicle') && !v.vehicle) e.vehicle = 'Select a vehicle';
  if (fields.includes('passengers')) {
    const p = Number(v.passengers);
    if (!v.passengers || !Number.isInteger(p) || p < 1 || p > 60) e.passengers = '1–60';
  }
  return e;
}

function whatsappSummary(v, service) {
  return [
    `Hi, I would like a car rental quote (${service}):`,
    v.pickup && `Pickup: ${v.pickup}`,
    v.drop && `Drop: ${v.drop}`,
    v.vehicle && `Vehicle: ${v.vehicle}`,
    v.passengers && `Passengers: ${v.passengers}`,
    v.name && `Name: ${v.name}`,
    v.phone && `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function Field({ id, label, icon: Icon, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-0.5 block text-[0.74rem] font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-accent" aria-hidden="true" />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-[0.72rem] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Enquiry form.
 * - Hero (default): service tabs + Name, Email, Phone.
 * - Popup (`singleStep`): Name, Phone, Vehicle, Passengers; route/vehicle can be prefilled via `initial`.
 * Only the fields a form shows (plus any prefilled route/service) are sent.
 */
export default function BookingForm({ formId = 'hero', initial = {}, singleStep = false, onDone }) {
  const fields = singleStep ? POPUP_FIELDS : HERO_FIELDS;
  const [tab, setTab] = useState(TABS[0]);
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    ...(initial.pickup ? { pickup: initial.pickup } : {}),
    ...(initial.drop ? { drop: initial.drop } : {}),
    ...(initial.vehicle && vehicleOptions.includes(initial.vehicle) ? { vehicle: initial.vehicle } : {}),
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | unconfigured
  const busy = useRef(false);
  const started = useRef(false);
  const formRef = useRef(null);
  const router = useRouter();
  const fid = (name) => `${formId}-${name}`;

  useEffect(() => {
    getAttribution();
  }, []);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    pushEventOnce(`form_start_${formId}`, 'form_start', { form_id: `${formId}_form` });
  };

  const update = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    if (key === 'vehicle' && value) pushEvent('select_vehicle', { vehicle: value, click_location: `${formId}_form` });
  };

  const serviceLabel = singleStep ? initial.service || 'Quote request' : tab.label;

  async function onSubmit(e) {
    e.preventDefault();
    if (busy.current || status === 'success') return;
    const all = validate(values, fields);
    setErrors(all);
    const first = fields.find((k) => all[k]);
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    busy.current = true;
    setStatus('submitting');
    const leadId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const service = serviceLabel;
    pushEvent('form_submit', { form_id: `${formId}_form`, service, vehicle: values.vehicle });

    // Send only what this form collected (+ prefilled route/vehicle)
    const payload = {
      name: values.name.trim(),
      phone: normalisePhone(values.phone),
      ...(fields.includes('email') ? { email: values.email.trim() } : {}),
      ...(values.vehicle ? { vehicle: values.vehicle } : {}),
      ...(fields.includes('passengers') ? { passengers: values.passengers } : {}),
      ...(values.pickup ? { pickup: values.pickup } : {}),
      ...(values.drop ? { drop: values.drop } : {}),
      company: values.company,
      service,
      leadId,
      attribution: getAttribution(),
      pageUrl: window.location.href,
    };

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        // Summary for the thank-you page
        try {
          sessionStorage.setItem(
            'kcr_last_enquiry',
            JSON.stringify({ name: payload.name, phone: values.phone, email: payload.email, pickup: payload.pickup, drop: payload.drop, vehicle: payload.vehicle, passengers: payload.passengers, service }),
          );
        } catch {}
        // generate_lead fires once per lead, only after the endpoint accepted it.
        let alreadySent = false;
        try {
          alreadySent = sessionStorage.getItem(`kcr_lead_${leadId}`) === '1';
          sessionStorage.setItem(`kcr_lead_${leadId}`, '1');
        } catch {}
        if (!alreadySent) {
          pushEventOnce(`lead_${leadId}`, 'generate_lead', {
            form_id: `${formId}_form`,
            lead_id: leadId,
            transaction_id: leadId,
            service,
            vehicle: values.vehicle,
          });
        }
        router.push('/thank-you');
        // Fallback if navigation is blocked for any reason
        setTimeout(() => setStatus('success'), 2500);
      } else if (data.code === 'NOT_CONFIGURED') {
        setStatus('unconfigured');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      busy.current = false;
    }
  }

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setStatus('idle');
  };

  const err = (k) => ({
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${fid(k)}-error` : undefined,
  });

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center px-2 py-8 text-center" role="status" aria-live="polite">
        <span className="grid size-14 place-items-center rounded-full bg-green-50 text-green-600">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-extrabold text-ink">Thank you, {values.name.split(' ')[0]}!</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Your enquiry has been received. Our team will contact you on {values.phone} with your quote.
        </p>
        <InlineWhatsApp message={whatsappSummary(values, serviceLabel)} label="Chat on WhatsApp" location={`${formId}_form`} />
        <button
          type="button"
          onClick={onDone || reset}
          className="mt-3 text-xs font-semibold text-muted underline underline-offset-4 hover:text-accent-text"
        >
          {onDone ? 'Close' : 'Send another enquiry'}
        </button>
      </div>
    );
  }

  /* --- Fields --- */
  const nameField = (
    <Field id={fid('name')} label="Full Name" icon={User} error={errors.name}>
      <input id={fid('name')} name="name" className="field" placeholder="Your name" autoComplete="name" value={values.name} onChange={update('name')} {...err('name')} />
    </Field>
  );
  const emailField = (
    <Field id={fid('email')} label="Email" icon={Mail} error={errors.email}>
      <input id={fid('email')} name="email" type="email" inputMode="email" className="field" placeholder="you@example.com" autoComplete="email" value={values.email} onChange={update('email')} {...err('email')} />
    </Field>
  );
  const phoneField = (
    <Field id={fid('phone')} label="Phone Number" icon={Phone} error={errors.phone}>
      <input id={fid('phone')} name="phone" type="tel" inputMode="tel" className="field" placeholder="Mobile number" autoComplete="tel" value={values.phone} onChange={update('phone')} {...err('phone')} />
    </Field>
  );
  const vehicleField = (
    <Field id={fid('vehicle')} label="Select Vehicle" icon={Car} error={errors.vehicle}>
      <select id={fid('vehicle')} name="vehicle" className="field" value={values.vehicle} onChange={update('vehicle')} {...err('vehicle')}>
        <option value="">Choose</option>
        {vehicleOptions.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  );
  const passengersField = (
    <Field id={fid('passengers')} label="Passengers" icon={Users} error={errors.passengers}>
      <input id={fid('passengers')} name="passengers" type="number" inputMode="numeric" min="1" max="60" placeholder="2" className="field" value={values.passengers} onChange={update('passengers')} {...err('passengers')} />
    </Field>
  );
  const submitButton = (label, className = 'w-full') => (
    <button type="submit" disabled={status === 'submitting'} className={`btn btn-accent min-h-[2.6rem] disabled:cursor-wait disabled:opacity-80 ${className}`}>
      {status === 'submitting' ? (
        <>
          <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
        </>
      ) : (
        <>
          {label} <ArrowRight className="size-4" aria-hidden="true" />
        </>
      )}
    </button>
  );

  return (
    <div>
      {!singleStep && (
        <div role="tablist" aria-label="Service type" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {TABS.map((t) => {
            const active = t.id === tab.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.8rem] font-bold transition-colors ${
                  active ? 'bg-accent text-white shadow-[0_6px_16px_-8px_rgba(234,88,12,0.8)]' : 'bg-sand text-ink hover:bg-[#ebe4d8]'
                }`}
              >
                <Icon className="size-4" aria-hidden="true" /> {t.label}
              </button>
            );
          })}
        </div>
      )}

      <form ref={formRef} onSubmit={onSubmit} onFocusCapture={onStart} noValidate className={`relative ${singleStep ? '' : 'mt-3'}`}>
        {singleStep ? (
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-2.5 sm:gap-3">
            {nameField}
            {phoneField}
            {vehicleField}
            {passengersField}
            <div className="col-span-2 pt-1">{submitButton('Send Enquiry')}</div>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-start">
            {nameField}
            {emailField}
            {phoneField}
            <div className="sm:col-span-3 lg:col-span-1 lg:pt-[1.35rem]">{submitButton('Enquire Now', 'w-full px-6 lg:w-auto')}</div>
          </div>
        )}

        {/* Honeypot – hidden from people, filled by bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={fid('company')}>Company</label>
          <input id={fid('company')} name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={update('company')} />
        </div>

        {status === 'error' && (
          <div className="mt-3 flex gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3 text-[0.82rem] text-red-700" role="alert">
            <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <p>
              We couldn&apos;t send your enquiry. Please try again or call{' '}
              <a href={site.phone.href} className="font-bold underline">
                {site.phone.display}
              </a>
              .
            </p>
          </div>
        )}
        {status === 'unconfigured' && (
          <div className="mt-3 rounded-lg border border-orange-200 bg-accent-tint p-3 text-[0.82rem] text-ink" role="alert">
            <p>Online enquiries aren&apos;t connected yet. Send these details to our team on WhatsApp:</p>
            <InlineWhatsApp message={whatsappSummary(values, serviceLabel)} label="Send on WhatsApp" location={`${formId}_form`} />
          </div>
        )}
      </form>
    </div>
  );
}

function InlineWhatsApp({ message, label, location }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => pushEvent('whatsapp_click', { click_location: location })}
      className="btn btn-whatsapp mt-3"
    >
      <WhatsAppIcon className="size-4" /> {label}
    </a>
  );
}
