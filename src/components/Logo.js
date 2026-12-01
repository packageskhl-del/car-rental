import Image from 'next/image';
import { site } from '@/config/site';
import { img } from '@/lib/images';

/**
 * Brand logo (public/images/kashmir-holiday-lab-logo.webp).
 * `tone="light"` (dark backgrounds) places it on a white rounded plate so it stays legible.
 */
export default function Logo({ className = '', tone = 'dark', href = '/', priority = false }) {
  const onDark = tone === 'light';
  return (
    <a
      href={href}
      className={`inline-flex shrink-0 items-center ${onDark ? 'rounded-xl bg-white px-3 py-2' : ''} ${className}`}
      aria-label={`${site.name} – home`}
    >
      <Image
        {...img('logo')}
        alt={`${site.name} logo`}
        sizes="130px"
        quality={75}
        {...(priority ? { preload: true } : {})}
        className="h-12 w-auto sm:h-14"
      />
    </a>
  );
}
