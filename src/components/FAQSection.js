'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/data/trust';
import { site } from '@/config/site';
import { CallLink, WhatsAppLink } from './ui/Actions';
import { WhatsAppIcon } from './ui/BrandIcons';

function Item({ faq, open, onToggle }) {
  const id = useId();
  return (
    <div className={`rounded-xl border transition-colors ${open ? 'border-accent/40 bg-white shadow-[var(--shadow-card)]' : 'border-line bg-white'}`}>
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
        >
          <span className="text-[0.92rem] font-bold text-ink">{faq.q}</span>
          <span
            aria-hidden="true"
            className={`grid size-7 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-accent text-white' : 'bg-sand text-ink'}`}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      {/* Answer stays in the DOM (FAQ schema parity); height animates via grid rows. */}
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="px-4 pb-4 text-[0.85rem] leading-relaxed text-muted">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-white">
      <div className="container-lux grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="title mt-3">
            Kashmir car rental questions, answered
          </h2>
          <p className="lead mt-3">Can&apos;t find what you need? Our team is available 24x7.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <CallLink location="faq" className="btn btn-navy">
              Call {site.phone.display}
            </CallLink>
            <WhatsAppLink location="faq" className="btn btn-whatsapp">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </WhatsAppLink>
          </div>
        </div>

        <div className="space-y-2.5">
          {faqs.map((f, i) => (
            <Item key={f.q} faq={f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
