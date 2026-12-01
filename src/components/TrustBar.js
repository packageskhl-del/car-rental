import { BadgeIndianRupee, CarFront, Headset, MountainSnow, UserRoundCheck } from 'lucide-react';
import { site } from '@/config/site';

const items = [
  { icon: MountainSnow, title: 'Local Kashmir Expertise', text: 'Srinagar-based team' },
  { icon: UserRoundCheck, title: 'Professional Drivers', text: 'Experienced on hill roads' },
  { icon: CarFront, title: 'Comfortable Vehicles', text: 'Sedans to Tempo Travellers' },
  { icon: BadgeIndianRupee, title: 'Transparent Tariffs', text: 'Clear quote on enquiry' },
  { icon: Headset, title: '24/7 Enquiry Help', text: 'Call or WhatsApp anytime' },
];

export default function TrustBar() {
  const { googleRating, yearsExperience } = site.claims;
  const stats = [
    yearsExperience.verified && { value: `${yearsExperience.value}+`, label: 'Years of local experience' },
    googleRating.verified && { value: `${googleRating.value}★`, label: `Google rating · ${googleRating.count} reviews` },
  ].filter(Boolean);

  return (
    <section aria-label="Why travellers trust us" className="border-b border-line bg-white">
      <div className="container-lux py-5">
        {stats.length > 0 && (
          <div className="mb-6 flex flex-wrap justify-center gap-x-12 gap-y-4 border-b border-line pb-6">
            {stats.map((s) => (
              <p key={s.label} className="text-center">
                <span className="block text-3xl font-extrabold text-accent-text">{s.value}</span>
                <span className="text-xs font-medium text-muted">{s.label}</span>
              </p>
            ))}
          </div>
        )}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={`flex items-center gap-3 rounded-xl border border-line bg-cream p-3.5 ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-tint text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.82rem] leading-snug font-bold text-ink">{title}</span>
                <span className="block text-[0.72rem] text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
