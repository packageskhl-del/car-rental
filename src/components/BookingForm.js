'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Car,
  CircleAlert,
  CircleCheck,
  Compass,
  LoaderCircle,
  MapPin,
  Navigation,
  Phone,
  Plane,
  Route,
  User,
  Users,
} from 'lucide-react';
import { vehicleOptions } from '@/data/fleet';
import { site, whatsappLink } from '@/config/site';
import { getAttribution, pushEvent, pushEventOnce } from '@/lib/tracking';
import { WhatsAppIcon } from './ui/BrandIcons';

const TABS = [
  { id: 'taxi', label: 'Taxi Service', icon: Car, pickup: 'e.g. Srinagar', drop: 'e.g. Gulmarg' },
  { id: 'airport', label: 'Airport Transfer', icon: Plane, pickup: 'Srinagar Airport (SXR)', drop: 'Your hotel / houseboat' },
  { id: 'sightseeing', label: 'Sightseeing', icon: Compass, pickup: 'Your hotel in Srinagar', drop: 'Places to visit' },
  { id: 'tour', label: 'Tour Cab', icon: Route, pickup: 'Trip start', drop: 'Trip end' },
];

const EMPTY = {
  pickup: '',
  drop: '',
  travelDate: '',
  returnDate: '',
  vehicle: '',
  passengers: '',
  name: '',
  phone: '',
  company: '', // honeypot
};

const STEP1 = ['pickup', 'drop', 'travelDate'];
const FIELD_ORDER = ['pickup', 'drop', 'travelDate', 'returnDate', 'vehicle', 'passengers', 'name', 'phone'];
// Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6-9.
const IN_PHONE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const normalisePhone = (v) => v.replace(/[\s\-().]/g, '');

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function validate(v, needRoute = true) {
  const e = {};
  if (needRoute && v.pickup.trim().length < 2) e.pickup = 'Enter pickup location';
  if (needRoute && v.drop.trim().length < 2) e.drop = 'Enter drop location';
  if (needRoute && !v.travelDate) e.travelDate = 'Choose travel date';
  else if (v.travelDate && v.travelDate < todayISO()) e.travelDate = 'Date is in the past';
  if (v.returnDate && v.travelDate && v.returnDate < v.travelDate) e.returnDate = 'Must be after travel date';
  if (!v.vehicle) e.vehicle = 'Select a vehicle';
  const p = Number(v.passengers);
  if (!v.passengers || !Number.isInteger(p) || p < 1 || p > 60) e.passengers = '1–60';
  if (v.name.trim().length < 2) e.name = 'Enter your full name';
  if (!IN_PHONE.test(normalisePhone(v.phone))) e.phone = 'Enter a valid 10-digit mobile number';
  return e;
}

function whatsappSummary(v, service) {
  return [
    `Hi, I would like a car rental quote (${service}):`,
    v.pickup && `Pickup: ${v.pickup}`,
    v.drop && `Drop: ${v.drop}`,
    v.travelDate && `Travel date: ${v.travelDate}${v.returnDate ? ` – Return: ${v.returnDate}` : ''}`,
    v.vehicle && `Vehicle: ${v.vehicle}`,
    v.passengers && `Passengers: ${v.passengers}`,
    v.name && `Name: ${v.name}`,
    v.phone && `Phone: ${v.phone}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function Field({ id, label, icon: Icon, error, optional, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-0.5 flex items-baseline justify-between text-[0.74rem] font-semibold text-ink">
        {label}
        {optional && <span className="text-[0.7rem] font-normal text-muted">Optional</span>}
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
 * Quote form.
 * - Hero (default): service tabs + 2 steps (route first, then vehicle & contact).
 * - Modal (`singleStep`): every field at once, optionally prefilled via `initial`.
 */
export default function BookingForm({ formId = 'hero', initial = {}, singleStep = false, onDone }) {
  const [tab, setTab] = useState(TABS[0]);
  const [step, setStep] = useState(singleStep ? 2 : 1);
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    ...(initial.pickup ? { pickup: initial.pickup } : {}),
    ...(initial.drop ? { drop: initial.drop } : {}),
    ...(initial.vehicle && vehicleOptions.includes(initial.vehicle) ? { vehicle: initial.vehicle } : {}),
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error | unconfigured
  const [minDate, setMinDate] = useState(undefined);
  const busy = useRef(false);
  const started = useRef(false);
  const formRef = useRef(null);
  const router = useRouter();
  const fid = (name) => `${formId}-${name}`;

  useEffect(() => {
    setMinDate(todayISO());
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

  const focusFirst = (errs, keys) => {
    const first = keys.find((k) => errs[k]);
    if (first) formRef.current?.querySelector(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (busy.current || status === 'success') return;
    const all = validate(values, !singleStep);

    if (!singleStep && step === 1) {
      const errs = Object.fromEntries(STEP1.filter((k) => all[k]).map((k) => [k, all[k]]));
      setErrors(errs);
      if (Object.keys(errs).length) return focusFirst(errs, STEP1);
      setStep(2);
      setTimeout(() => formRef.current?.querySelector('[name="vehicle"]')?.focus(), 50);
      return;
    }

    setErrors(all);
    if (Object.keys(all).length) {
      if (!singleStep && STEP1.some((k) => all[k])) setStep(1);
      return focusFirst(all, singleStep ? ['name', 'phone', 'vehicle', 'passengers'] : FIELD_ORDER);
    }

    busy.current = true;
    setStatus('submitting');
    const leadId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const service = singleStep ? initial.service || 'Quote request' : tab.label;
    pushEvent('form_submit', { form_id: `${formId}_form`, service, vehicle: values.vehicle });

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          service,
          phone: normalisePhone(values.phone),
          leadId,
          attribution: getAttribution(),
          pageUrl: window.location.href,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        // Summary for the thank-you page
        try {
          sessionStorage.setItem(
            'kcr_last_enquiry',
            JSON.stringify({ name: values.name, phone: values.phone, pickup: values.pickup, drop: values.drop, travelDate: values.travelDate, vehicle: values.vehicle, passengers: values.passengers, service }),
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
    setStep(singleStep ? 2 : 1);
    setStatus('idle');
  };

  const err = (k) => ({
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${fid(k)}-error` : undefined,
  });

  const serviceLabel = singleStep ? initial.service || 'Quote request' : tab.label;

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

  /* --- Field blocks (shared by both layouts) --- */
  const pickupField = (
    <Field id={fid('pickup')} label="Pickup Location" icon={MapPin} error={errors.pickup}>
      <input id={fid('pickup')} name="pickup" className="field" placeholder={singleStep ? 'e.g. Srinagar' : tab.pickup} autoComplete="off" value={values.pickup} onChange={update('pickup')} {...err('pickup')} />
    </Field>
  );
  const dropField = (
    <Field id={fid('drop')} label="Drop Location" icon={Navigation} error={errors.drop}>
      <input id={fid('drop')} name="drop" className="field" placeholder={singleStep ? 'e.g. Gulmarg' : tab.drop} autoComplete="off" value={values.drop} onChange={update('drop')} {...err('drop')} />
    </Field>
  );
  const dateField = (
    <Field id={fid('travelDate')} label="Travel Date" icon={CalendarDays} error={errors.travelDate}>
      <input id={fid('travelDate')} name="travelDate" type="date" min={minDate} className="field pr-2" value={values.travelDate} onChange={update('travelDate')} {...err('travelDate')} />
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
  const returnField = (
    <Field id={fid('returnDate')} label="Return Date" icon={CalendarDays} error={errors.returnDate} optional>
      <input id={fid('returnDate')} name="returnDate" type="date" min={values.travelDate || minDate} className="field pr-2" value={values.returnDate} onChange={update('returnDate')} {...err('returnDate')} />
    </Field>
  );
  const nameField = (
    <Field id={fid('name')} label="Full Name" icon={User} error={errors.name}>
      <input id={fid('name')} name="name" className="field" placeholder="Your name" autoComplete="name" value={values.name} onChange={update('name')} {...err('name')} />
    </Field>
  );
  const phoneField = (
    <Field id={fid('phone')} label="Phone Number" icon={Phone} error={errors.phone}>
      <input id={fid('phone')} name="phone" type="tel" inputMode="tel" className="field" placeholder="Mobile number" autoComplete="tel" value={values.phone} onChange={update('phone')} {...err('phone')} />
    </Field>
  );
  const submitButton = (label) => (
    <button type="submit" disabled={status === 'submitting'} className="btn btn-accent min-h-[2.6rem] w-full disabled:cursor-wait disabled:opacity-80">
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
                onClick={() => {
                  setTab(t);
                  if (t.id === 'airport' && !values.pickup) setValues((v) => ({ ...v, pickup: 'Srinagar Airport (SXR)' }));
                }}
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
        ) : step === 1 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_auto] lg:items-start">
            {pickupField}
            {dropField}
            {dateField}
            <div className="sm:col-span-2 lg:col-span-1 lg:pt-[1.35rem]">
              <button type="submit" className="btn btn-accent min-h-[2.6rem] w-full px-6 lg:w-auto">
                Enquire Now <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-3 flex items-center justify-between gap-3 rounded-lg bg-cream px-3 py-2 text-[0.78rem] text-muted">
              <span className="truncate">
                <span className="font-semibold text-ink">{values.pickup}</span> → <span className="font-semibold text-ink">{values.drop}</span> · {values.travelDate}
              </span>
              <button type="button" onClick={() => setStep(1)} className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent-text">
                <ArrowLeft className="size-3.5" aria-hidden="true" /> Edit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="col-span-2 sm:col-span-1">{vehicleField}</div>
              {passengersField}
              {returnField}
              <div className="col-span-2 sm:col-span-1">{nameField}</div>
              <div className="col-span-2 sm:col-span-1">{phoneField}</div>
              <div className="col-span-2 lg:col-span-2 lg:pt-[1.35rem]">{submitButton('Send Enquiry')}</div>
            </div>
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
            <p>Online enquiries aren&apos;t connected yet. Send these trip details to our team on WhatsApp:</p>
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
