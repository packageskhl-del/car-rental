import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { QuoteButton, WhatsAppLink } from './ui/Actions';
import { WhatsAppIcon } from './ui/BrandIcons';
import { img } from '@/lib/images';

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-white pb-14 md:pb-20">
      <div className="container-lux">
        <div className="relative isolate overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-10 sm:py-16">
          <Image {...img('kashmir-meadow')} alt="Green Kashmir meadow with a river and snow-capped mountains at sunrise" sizes="(min-width: 1200px) 1150px, 100vw" quality={65} className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/60" />
          <h2 id="final-cta-title" className="text-[1.9rem] leading-tight font-extrabold tracking-tight text-white sm:text-[2.6rem]">
            Ready to Explore <span className="text-[#ff8a3d]">Kashmir?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.95rem] leading-relaxed text-white/90">
            Get a personalized car rental quote and plan your Kashmir journey with confidence.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <QuoteButton location="final_cta" className="btn btn-accent">
              Send Enquiry <ArrowRight className="size-4" aria-hidden="true" />
            </QuoteButton>
            <WhatsAppLink location="final_cta" className="btn btn-whatsapp">
              <WhatsAppIcon className="size-4" /> WhatsApp Enquiry
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
