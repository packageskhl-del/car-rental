import { ArrowUpRight, Quote, Star } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Slider from './ui/Slider';
import { reviews } from '@/data/trust';
import { site } from '@/config/site';

function GoogleMark({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function Testimonials() {
  const rating = site.claims.googleRating;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section bg-cream">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading
            id="reviews-title"
            eyebrow="Traveller Reviews"
            title="What our travellers say"
            text="Excerpts from Google reviews left by travellers who toured Kashmir with our drivers."
          />
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {rating.verified && (
              <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {rating.value} · {rating.count} Google reviews
              </p>
            )}
            <a href={site.social.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <GoogleMark /> Read all reviews <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8">
          <Slider label="Traveller reviews">
          {reviews.map((r) => (
            <figure key={r.name} className="card flex w-full flex-col border-[#efe3d6] p-4 shadow-[0_16px_36px_-18px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-1 hover:border-accent/50">
                <Quote className="size-5 text-accent" aria-hidden="true" />
                <blockquote className="mt-2 flex-1 text-[0.86rem] leading-relaxed text-ink">“{r.text}”</blockquote>
                <figcaption className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <span className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-full bg-accent-tint text-[0.72rem] font-bold text-accent-text">
                      {r.name.charAt(0)}
                    </span>
                    <span className="text-[0.8rem] font-bold text-ink">{r.name}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[0.7rem] text-muted">
                    <GoogleMark className="size-3.5" /> Google
                  </span>
                </figcaption>
              </figure>
          ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
