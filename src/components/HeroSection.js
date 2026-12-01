import Image from 'next/image';
import { ArrowRight, Check, Headset, MountainSnow, Phone, ShieldCheck } from 'lucide-react';
import BookingForm from './BookingForm';
import { CallLink, QuoteButton } from './ui/Actions';
import { img } from '@/lib/images';
import { site } from '@/config/site';

const perks = ['Airport Pickup & Drop', 'Local Sightseeing', 'Experienced Local Drivers', '24×7 Support'];

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-linear-to-br from-[#ffd3b3] via-[#ffe2cc] to-[#fff0e4]"
    >
      {/* Decorative colour – no background photo */}
      <div aria-hidden="true" className="absolute -top-32 -right-32 -z-10 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(234,88,12,0.28),transparent)]" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-40 -z-10 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,185,137,0.55),transparent)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(#e7a274_1px,transparent_1px)] bg-size-[22px_22px] mask-[linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="container-lux pt-8 pb-10 sm:pt-10 lg:pt-10 lg:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Text */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white py-1.5 pr-4 pl-1.5 text-[0.7rem] font-bold tracking-[0.1em] text-accent-text uppercase shadow-sm">
              <span className="grid size-6 place-items-center rounded-full bg-accent text-white">
                <MountainSnow className="size-3.5" aria-hidden="true" />
              </span>
              Srinagar · Gulmarg · Pahalgam · Sonamarg
            </p>

            <h1
              id="hero-title"
              className="mt-5 text-[2.4rem] leading-[1.08] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              Kashmir Car Rental
              <br />
              <span className="relative inline-block text-accent">
                With Local Driver.
                <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent/35">
                  <path d="M2 10C70 3 160 1 298 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-ink/80">
              Private taxi &amp; cab hire from Srinagar with experienced Kashmiri drivers. Airport pickup, local
              sightseeing and trips to Gulmarg, Pahalgam and Sonamarg – Sedan, Ertiga, Innova Crysta and Tempo
              Traveller.
            </p>

            {/* Car photo on phones (desktop shows the larger card on the right) */}
            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl bg-sand shadow-[var(--shadow-lift)] lg:hidden">
              <Image
                {...img('vehicle-innova-crysta')}
                alt="White Toyota Innova Crysta taxi for Kashmir car rental with driver"
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 0px, 92vw"
                quality={75}
                className="h-full w-full object-cover object-[50%_60%]"
              />
              <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-[0.72rem] font-bold text-ink shadow-sm">
                Innova Crysta · 6–7 seats · With driver
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <QuoteButton location="hero" className="btn btn-accent">
                Enquire Now <ArrowRight className="size-4" aria-hidden="true" />
              </QuoteButton>
              <CallLink location="hero" className="btn btn-outline">
                <Phone className="size-4 text-accent" aria-hidden="true" /> {site.phone.display}
              </CallLink>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] font-semibold text-ink">
              {['Private cab with driver', 'Transparent tariffs', 'Help 24×7'].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span className="grid size-4.5 place-items-center rounded-full bg-green-100 text-green-700">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual card (photo is content, not background) */}
          <div className="relative mx-auto hidden w-full max-w-[32rem] lg:block">
            <div aria-hidden="true" className="absolute -top-4 -right-4 h-full w-full rounded-[2rem] border-2 border-dashed border-accent/30" />
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] bg-sand shadow-[var(--shadow-lift)]">
              <Image
                {...img('vehicle-innova-crysta')}
                alt="White Toyota Innova Crysta, a popular car for Kashmir car rental with driver"
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 32rem, 0px"
                quality={75}
                className="h-full w-full object-cover object-[50%_60%]"
              />
              <span className="absolute top-4 right-4 rounded-lg bg-white/95 px-2.5 py-1.5 text-[0.72rem] font-bold text-ink shadow-sm">
                Innova Crysta · 6–7 seats
              </span>
            </div>

            <div className="absolute -top-5 -left-6 flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-[var(--shadow-lift)]">
              <span className="grid size-9 place-items-center rounded-lg bg-accent-tint text-accent">
                <Headset className="size-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.82rem] font-extrabold text-ink">24×7 Enquiry Help</span>
                <span className="text-[0.7rem] text-muted">Call or WhatsApp</span>
              </span>
            </div>

            <div className="absolute -bottom-8 -left-6 flex w-64 items-center gap-3 rounded-2xl bg-white p-2.5 shadow-[var(--shadow-lift)]">
              <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-sand">
                <Image {...img('vehicle-tempo')} alt="Tempo Traveller for group travel" sizes="80px" quality={60} className="h-full w-full object-cover" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[0.85rem] font-extrabold text-ink">Cars for every group</span>
                <span className="block text-[0.72rem] text-muted">Sedan · SUV · Tempo Traveller</span>
                <span className="mt-1 inline-flex items-center gap-1 text-[0.68rem] font-bold text-green-700">
                  <ShieldCheck className="size-3" aria-hidden="true" /> With local driver
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Enquiry card – full width */}
        <div
          id="quote"
          className="relative mt-10 scroll-mt-20 rounded-2xl border border-line bg-white p-4 shadow-[0_24px_60px_-28px_rgba(16,29,43,0.35)] sm:px-5 sm:py-4 lg:mt-10"
        >
          <BookingForm formId="hero" />
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-2.5 text-[0.76rem] font-medium text-muted sm:flex sm:justify-around">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-3.5 shrink-0 text-accent" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
