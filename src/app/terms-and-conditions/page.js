import LegalPage from '@/components/LegalPage';
import { site } from '@/config/site';

export const metadata = {
  title: 'Terms and Conditions',
  description: `Terms for using the ${site.name} website and requesting car rental quotes.`,
  alternates: { canonical: '/terms-and-conditions' },
};

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions" path="/terms-and-conditions" updated="30 November 2026">
      <p>By using this website and requesting a quote from {site.name}, you agree to the following terms.</p>
      <h2>Quotes and tariffs</h2>
      <ul>
        <li>A quote is an estimate based on the details you provide. It becomes a booking only when we confirm it with you.</li>
        <li>
          Final prices depend on route, season, number of days, vehicle availability and applicable terms. Any rate shown on
          this website is indicative and may change.
        </li>
        <li>What a fare includes (for example fuel, tolls, parking and driver allowance) is stated in your quote.</li>
      </ul>
      <h2>Bookings, changes and cancellations</h2>
      <p>
        Payment, advance, change and cancellation terms for your trip are shared with your quote and booking confirmation.
        Please read them before confirming.
      </p>
      <h2>Travel conditions</h2>
      <p>
        Mountain routes in Kashmir can be affected by weather, road closures and official restrictions. Itineraries may
        need to change for safety reasons.
      </p>
      <h2>Website content</h2>
      <p>
        Vehicle and destination photos are representative. Specific vehicle models are subject to availability.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.emails[1]}`}>{site.emails[1]}</a> or {site.phone.display}.
      </p>
    </LegalPage>
  );
}
