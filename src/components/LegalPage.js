import Logo from './Logo';
import Footer from './Footer';
import { JsonLd, breadcrumbSchema } from '@/lib/schema';
import { site } from '@/config/site';

/** Shared shell for simple text pages (privacy, terms, credits). */
export default function LegalPage({ title, path, updated, children }) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: `${site.url}/` },
          { name: title, url: `${site.url}${path}` },
        ])}
      />
      <header className="border-b border-line bg-white">
        <div className="container-lux flex h-[4.5rem] items-center justify-between">
          <Logo />
          <a href="/#quote" className="btn btn-accent min-h-10 px-4 text-[0.8rem]">
            Enquire Now
          </a>
        </div>
      </header>
      <main className="bg-cream py-12 text-ink sm:py-16">
        <article className="container-lux max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <a href="/" className="hover:text-accent-text">Home</a> <span aria-hidden="true">/</span> {title}
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          {updated && <p className="mt-2 text-sm text-muted">Last updated: {updated}</p>}
          <div className="mt-8 space-y-5 text-[0.93rem] leading-relaxed text-muted [&_a]:text-accent-text [&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </article>
      </main>
      <Footer home={false} />
    </>
  );
}
