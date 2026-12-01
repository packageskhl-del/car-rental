import LegalPage from '@/components/LegalPage';
import { fullAddress, site } from '@/config/site';

export const metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects and uses the details you share when you request a car rental quote.`,
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="1 December 2026">
      <p>
        This policy explains what information {site.name} (&quot;we&quot;, &quot;us&quot;) collects through this
        website and how it is used.
      </p>
      <h2>Information you give us</h2>
      <p>When you send an enquiry, we collect the details you enter in the enquiry form:</p>
      <ul>
        <li>Pickup and drop locations, travel and return dates</li>
        <li>Preferred vehicle and number of passengers</li>
        <li>Your name and phone number</li>
      </ul>
      <p>If you contact us by phone, WhatsApp or email, we receive the details you choose to share there.</p>
      <p>
        Your enquiry is delivered to our team by e-mail (Google Gmail) so that we can call or WhatsApp you back. It is
        not shared with anyone else.
      </p>
      <h2>Information collected automatically</h2>
      <p>
        When you arrive from an advertisement or a tracked link, we record campaign details such as the Google Ads
        click identifier (gclid, gbraid, wbraid) and UTM parameters, along with the page you landed on. These are stored
        in your browser and sent with your enquiry so we can understand which campaigns bring enquiries. This website
        may use Google Tag Manager and Google Ads conversion tracking, which can set cookies. See{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          how Google uses information from sites that use its services
        </a>
        .
      </p>
      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and prepare your quote</li>
        <li>To arrange your trip if you decide to go ahead</li>
        <li>To measure the performance of our advertising</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Contact</h2>
      <p>
        For any questions about your data, or to ask us to delete it, contact us at{' '}
        <a href={`mailto:${site.emails[0]}`}>{site.emails[0]}</a>, call {site.phone.display}, or write to us at{' '}
        {fullAddress}.
      </p>
    </LegalPage>
  );
}
