import Image from 'next/image';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { img } from '@/lib/images';
import SectionHeading from './ui/SectionHeading';
import { CallLink, QuoteButton } from './ui/Actions';
import Slider from './ui/Slider';
import { routes } from '@/data/places';
import { site } from '@/config/site';

export default function RoutesSection() {
  return (
    <section id="routes" aria-labelledby="routes-title" className="section on-dark relative isolate overflow-hidden bg-navy">
      {/* Background: mountain photo + navy wash + warm glow + dotted map grid */}
      <Image {...img('kashmir-meadow')} alt="" aria-hidden="true" sizes="100vw" quality={50} className="absolute inset-0 -z-30 h-full w-full object-cover opacity-45" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(15,23,42,0.92)_0%,rgba(15,23,42,0.78)_45%,rgba(15,23,42,0.95)_100%)]" />
      <div aria-hidden="true" className="absolute -top-40 -right-32 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(234,88,12,0.28),transparent)]" />
      <div aria-hidden="true" className="absolute -bottom-48 -left-40 -z-10 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.16),transparent)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,#000,transparent_85%)]" />
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            id="routes-title"
            eyebrow="Popular Taxi Routes"
            title="Popular Kashmir taxi routes"
            
          />
          <CallLink location="routes" className="btn w-fit shrink-0 border border-white/25 bg-white/15 text-white hover:bg-white hover:text-ink">
            <Phone className="size-4 text-[#fdba8c]" aria-hidden="true" /> {site.phone.display}
          </CallLink>
        </div>

        <div className="mt-8">
          <Slider label="Popular taxi routes" slideClass="w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
          {routes.map((r) => (
            <article key={r.id} className="card flex w-full flex-col p-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)] transition-all hover:-translate-y-1 hover:border-accent/60">
              <div className="flex items-center gap-2 text-[0.74rem] font-semibold text-muted">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                <span>{r.from}</span>
                <span aria-hidden="true" className="h-px flex-1 border-t border-dashed border-[#d8d2c6]" />
                <span className="text-accent-text">{r.to}</span>
              </div>
              <h3 className="mt-3 text-[1rem] font-extrabold text-ink">{r.title}</h3>
              <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-muted">{r.text}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
                <span className="text-[0.76rem] font-medium text-muted">Fare on request</span>
                <QuoteButton prefill={{ ...r.prefill, service: r.title }} location={`route_${r.id}`} aria-label={`Enquire about ${r.title}`} className="btn btn-accent min-h-9 px-4 text-[0.8rem]">
                  Enquire Now <ArrowRight className="size-3.5" aria-hidden="true" />
                </QuoteButton>
              </div>
            </article>
          ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
