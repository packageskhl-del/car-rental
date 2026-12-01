import Image from 'next/image';
import { ArrowRight, CarFront, Luggage, ShieldCheck, Users } from 'lucide-react';
import { QuoteButton } from './ui/Actions';

function Spec({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-cream px-3 py-2.5 leading-tight">
      <dt className="flex items-center gap-1.5 text-[0.64rem] font-semibold tracking-wide text-muted uppercase">
        <Icon className="size-3.5 text-accent" aria-hidden="true" /> {label}
      </dt>
      <dd className="mt-1 text-[0.84rem] font-bold text-ink">{value}</dd>
    </div>
  );
}

export default function VehicleCard({ vehicle, image }) {
  const seats = vehicle.seats.replace(/ passengers$/, '');
  return (
    <article
      className="reveal group flex w-full flex-col rounded-2xl border border-line bg-white p-2.5 shadow-[var(--shadow-card)] transition-[box-shadow,border-color,translate] duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-sand">
        {image ? (
          <Image
            {...image}
            alt={vehicle.alt}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
            quality={70}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-sand to-accent-tint text-accent">
            <CarFront className="size-10" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-[0.72rem] font-semibold text-muted">Photo coming soon</span>
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/45 to-transparent" />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-accent px-2.5 py-1 text-[0.66rem] font-bold text-white shadow-sm">
          {vehicle.category}
        </span>
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[0.66rem] font-bold text-green-700 shadow-sm">
          <ShieldCheck className="size-3" aria-hidden="true" /> With driver
        </span>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1">
        <h3 className="text-[1.08rem] font-extrabold tracking-tight text-ink">{vehicle.name}</h3>
        <p className="mt-0.5 line-clamp-1 text-[0.76rem] text-muted" title={vehicle.models}>
          {vehicle.models}
        </p>

        <dl className="mt-3 grid grid-cols-2 gap-2">
          <Spec icon={Users} label="Seats" value={seats} />
          <Spec icon={Luggage} label="Luggage" value={vehicle.luggage} />
        </dl>

        <div className="min-h-3 flex-1" aria-hidden="true" />

        <div className="mt-3 flex items-center justify-between border-t border-dashed border-line pt-3">
          <span className="text-[0.74rem] font-medium text-muted">Price on request</span>
          <a
            href="#tariff"
            aria-label={`View tariff for ${vehicle.name}`}
            className="inline-flex items-center gap-1 text-[0.76rem] font-bold text-accent-text hover:gap-1.5"
          >
            View Tariff <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <QuoteButton
          vehicle={vehicle.option || vehicle.name}
          location="fleet_card"
          aria-label={`Enquire about ${vehicle.name}`}
          className="btn mt-3 w-full bg-navy text-white transition-colors group-hover:bg-accent hover:bg-accent-hover"
        >
          Enquire Now <ArrowRight className="size-4" aria-hidden="true" />
        </QuoteButton>
      </div>
    </article>
  );
}
