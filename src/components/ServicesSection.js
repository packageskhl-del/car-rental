import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { QuoteButton } from './ui/Actions';
import Slider from './ui/Slider';
import { services } from '@/data/places';
import { img } from '@/lib/images';

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff1e6_0%,#fff8f2_60%,#ffffff_100%)]">
      <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(234,88,12,0.16),transparent)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(234,88,12,0.10)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]" />
      <div className="container-lux">
        <SectionHeading
          id="services-title"
          eyebrow="Our Car Rental Services"
          title="Every Kashmir journey, privately driven"
          text="From Srinagar Airport pickups to multi-day private tours – choose the service that fits your trip."
        />

        <div className="mt-8">
          <Slider label="Car rental services">
          {services.map((s) => (
            <article key={s.id} className="card group flex w-full flex-col overflow-hidden border-[#f1dccb] shadow-[0_16px_36px_-18px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-1 hover:border-accent/50">
              <div className="aspect-[16/10] overflow-hidden bg-sand">
                <Image
                  {...img(s.image)}
                  alt={s.alt}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 85vw"
                  quality={60}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[1.02rem] font-extrabold text-ink">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-muted">{s.text}</p>
                <QuoteButton
                  prefill={{ ...s.prefill, service: s.title }}
                  location={`service_${s.id}`}
                  aria-label={`Enquire now about ${s.title}`}
                  className="btn btn-accent mt-4 min-h-10 w-full px-4 text-[0.85rem]"
                >
                  Enquire Now <ArrowRight className="size-4" aria-hidden="true" />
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
