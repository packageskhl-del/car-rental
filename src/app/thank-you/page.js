import Logo from '@/components/Logo';
import Footer from '@/components/Footer';
import ThankYouContent from '@/components/ThankYouContent';

export const metadata = {
  title: 'Thank You – Enquiry Received',
  description: 'Your Kashmir car rental enquiry has been received. Our team will contact you shortly.',
  alternates: { canonical: '/thank-you' },
  // Conversion page: keep it out of search results
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-lux flex h-[4.5rem] items-center justify-between">
          <Logo />
          <a href="/" className="text-[0.85rem] font-semibold text-muted hover:text-accent-text">
            ← Back to home
          </a>
        </div>
      </header>
      <main className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff1e6_0%,#fff8f2_55%,#ffffff_100%)] py-12 sm:py-16">
        <div aria-hidden="true" className="absolute -top-32 -right-24 -z-10 size-[26rem] rounded-full bg-accent/15 blur-[100px]" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-32 -z-10 size-[24rem] rounded-full bg-green-400/10 blur-[100px]" />
        <ThankYouContent />
      </main>
      <Footer home={false} />
    </>
  );
}
