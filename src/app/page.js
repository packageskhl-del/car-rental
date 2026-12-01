import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import FleetSection from '@/components/FleetSection';
import ServicesSection from '@/components/ServicesSection';
import RoutesSection from '@/components/RoutesSection';
import TariffSection from '@/components/TariffSection';
import Testimonials from '@/components/Testimonials';
import FAQSection from '@/components/FAQSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import MobileStickyCTA from '@/components/MobileStickyCTA';
import QuoteModal from '@/components/QuoteModal';
import { JsonLd, breadcrumbSchema, faqSchema, localBusinessSchema, servicesSchema } from '@/lib/schema';
import { site } from '@/config/site';

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={servicesSchema()} />
      <JsonLd data={faqSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: 'Kashmir Car Rental', url: `${site.url}/` }])} />

      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSection />
        <TrustBar />
        <FleetSection />
        <ServicesSection />
        <RoutesSection />
        <TariffSection />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
      <QuoteModal />
    </>
  );
}
