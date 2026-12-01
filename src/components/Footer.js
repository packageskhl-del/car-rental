import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { CallLink, WhatsAppLink } from './ui/Actions';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './ui/BrandIcons';
import { fullAddress, navLinks, site } from '@/config/site';
import { destinations, services } from '@/data/places';

function Col({ title, children }) {
  return (
    <div>
      <h2 className="text-[0.82rem] font-bold text-white">{title}</h2>
      <ul className="mt-3.5 space-y-2 text-[0.8rem] text-[#a9b5c2]">{children}</ul>
    </div>
  );
}

const social = 'grid size-9 place-items-center rounded-lg bg-white/10 text-white transition-colors hover:bg-accent';

export default function Footer({ home = true }) {
  const base = home ? '' : '/';
  return (
    <footer className="bg-navy pb-24 lg:pb-0">
      <div className="container-lux grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_0.8fr_1.4fr] lg:gap-8">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-[0.8rem] leading-relaxed text-[#a9b5c2]">
            {site.name} is a Srinagar-based Kashmir taxi service offering private cabs with local drivers for airport
            transfers, sightseeing and tours across Kashmir.
          </p>
          <div className="mt-4 flex gap-2">
            {site.social.facebook && (
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}>
                <FacebookIcon />
              </a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}>
                <InstagramIcon />
              </a>
            )}
            <WhatsAppLink location="footer_icon" aria-label="WhatsApp" className={social}>
              <WhatsAppIcon className="size-4" />
            </WhatsAppLink>
          </div>
        </div>

        <Col title="Quick Links">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={`${base}${l.href}`} className="hover:text-white">{l.label}</a>
            </li>
          ))}
        </Col>

        <Col title="Car Rental Services">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`${base}#services`} className="hover:text-white">{s.title}</a>
            </li>
          ))}
        </Col>

        <Col title="Destinations">
          {destinations.map((d) => (
            <li key={d.id}>
              <a href={`${base}#routes`} className="hover:text-white">{d.name}</a>
            </li>
          ))}
        </Col>

        <Col title="Contact Us">
          {site.phones.map((p, i) => (
            <li key={p.href}>
              <CallLink href={p.href} location={`footer_phone_${i + 1}`} className="flex gap-2.5 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" /> {p.display}
              </CallLink>
            </li>
          ))}
          <li>
            <WhatsAppLink location="footer" className="flex gap-2.5 hover:text-white">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-accent" /> WhatsApp {site.whatsapp.display}
            </WhatsAppLink>
          </li>
          {site.emails.map((e) => (
            <li key={e}>
              <a href={`mailto:${e}`} className="flex gap-2.5 break-all hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" /> {e}
              </a>
            </li>
          ))}
          <li>
            <address className="flex gap-2.5 not-italic">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={site.social.googleMaps} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {fullAddress}
              </a>
            </address>
          </li>
          <li className="flex gap-2.5">
            <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" /> {site.hours}
          </li>
        </Col>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux grid gap-3 py-5 text-center text-[0.75rem] text-[#a9b5c2] md:grid-cols-[1fr_auto_1fr] md:items-center md:text-left">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="text-[0.9rem] text-[#c9d2dc] md:text-center">
            Created by{' '}
            <a
              href="https://deenxconsultancy.com/"
              target="_blank"
              rel="noopener"
              className="font-bold text-white underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-[#fdba8c]"
            >
              Deenx Consultancy
            </a>
          </p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-1 md:justify-end">
            <a href="/privacy-policy" className="hover:text-white">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-white">Terms and Conditions</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
