'use client';

import { Phone } from 'lucide-react';
import { CallLink, QuoteButton, WhatsAppLink } from './ui/Actions';
import { WhatsAppIcon } from './ui/BrandIcons';

/** Fixed bottom bar on mobile/tablet: Call · WhatsApp · Quote. */
export default function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(16,29,43,0.25)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <CallLink location="sticky_mobile" className="btn btn-navy min-h-11 gap-1.5 px-2 text-[0.8rem]">
          <Phone className="size-4" aria-hidden="true" /> Call
        </CallLink>
        <WhatsAppLink location="sticky_mobile" className="btn btn-whatsapp min-h-11 gap-1.5 px-2 text-[0.8rem]">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </WhatsAppLink>
        <QuoteButton location="sticky_mobile" className="btn btn-accent min-h-11 px-2 text-[0.8rem]">
          Enquire
        </QuoteButton>
      </div>
    </div>
  );
}
