'use client';

import { useEffect, useState } from 'react';
import { Clock, Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import { navLinks, site } from '@/config/site';
import { CallLink, QuoteButton } from './ui/Actions';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'border-line shadow-[0_4px_20px_-12px_rgba(16,29,43,0.25)]' : 'border-transparent'}`}>
      <div className="container-lux flex h-16 items-center justify-between gap-6">
        <Logo priority />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[0.86rem] font-semibold text-ink/80 transition-colors hover:text-accent-text">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <CallLink location="header" className="hidden items-center gap-2.5 md:flex">
            <span className="grid size-9 place-items-center rounded-full bg-accent-tint text-accent">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="flex items-center gap-1 text-[0.68rem] font-medium text-muted">
                <Clock className="size-3" aria-hidden="true" /> Open 24×7
              </span>
              <span className="text-[0.88rem] font-bold text-ink">{site.phone.display}</span>
            </span>
          </CallLink>
          <QuoteButton location="header" className="btn btn-accent hidden !min-h-10 sm:inline-flex">
            Enquire Now
          </QuoteButton>
          <CallLink
            location="header_mobile"
            aria-label={`Call ${site.phone.display}`}
            className="grid size-10 place-items-center rounded-full bg-accent-tint text-accent md:hidden"
          >
            <Phone className="size-[1.1rem]" aria-hidden="true" />
          </CallLink>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white px-4 pt-4 pb-28 lg:hidden">
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 text-[1.05rem] font-semibold text-ink">
                  {l.label}
                  <span className="text-accent">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <QuoteButton location="mobile_menu" className="btn btn-accent mt-6 w-full" onClickCapture={() => setOpen(false)}>
          Send Enquiry
        </QuoteButton>
      </div>
    </header>
  );
}
