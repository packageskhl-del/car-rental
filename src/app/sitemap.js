import { site } from '@/config/site';

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${site.url}/terms-and-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
