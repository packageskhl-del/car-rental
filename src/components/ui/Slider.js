'use client';

import { Children, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Lightweight swipe slider (native scroll-snap, no library).
 * Each child becomes one slide; widths are set via `slideClass`.
 */
export default function Slider({ children, label, slideClass = 'w-[85%] sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]' }) {
  const track = useRef(null);
  const slides = Children.toArray(children);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const frame = useRef(0);
  const measure = useCallback(() => {
    frame.current = 0;
    const el = track.current;
    if (!el) return;
    const first = el.children[0];
    const step = first ? first.offsetWidth + 16 : el.clientWidth;
    const next = Math.min(slides.length - 1, Math.round(el.scrollLeft / step));
    const start = el.scrollLeft < 4;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setActive((a) => (a === next ? a : next));
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, [slides.length]);
  const update = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame.current);
    };
  }, [update]);

  const goTo = (i) => {
    const el = track.current;
    const target = el?.children[i];
    if (target) el.scrollTo({ left: target.offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' });
  };
  const by = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' });
  };

  const arrow =
    'grid size-10 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition-colors hover:bg-accent hover:text-white hover:border-accent disabled:pointer-events-none disabled:opacity-35';

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 -my-9 py-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((child, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`} className={`flex shrink-0 snap-start ${slideClass}`}>
            {child}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-6 bg-accent' : 'w-2 bg-line hover:bg-muted'}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => by(-1)} disabled={edges.start} aria-label="Previous" className={arrow}>
            <ChevronLeft className="size-5" />
          </button>
          <button type="button" onClick={() => by(1)} disabled={edges.end} aria-label="Next" className={arrow}>
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
