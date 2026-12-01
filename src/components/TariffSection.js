import { ArrowRight, Info } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { QuoteButton, WhatsAppLink } from './ui/Actions';
import { WhatsAppIcon } from './ui/BrandIcons';
import { tariffConditions, tariffRows } from '@/data/trust';
import { site } from '@/config/site';

export default function TariffSection() {
  const rate = site.publishedPackageRate;
  return (
    <section id="tariff" aria-labelledby="tariff-title" className="section bg-white">
      <div className="container-lux">
        <SectionHeading
          id="tariff-title"
          eyebrow="Kashmir Car Rental Rates"
          title="Kashmir taxi tariff, quoted for your trip"
          text="Rates change with route, season and group size, so we quote every trip individually. Request the latest tariff for any vehicle and route."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="card overflow-hidden">
            <table className="w-full text-left text-[0.85rem]">
              <caption className="sr-only">Kashmir car rental tariff by vehicle category and route</caption>
              <thead className="hidden bg-cream text-[0.72rem] font-bold text-muted uppercase sm:table-header-group">
                <tr>
                  <th scope="col" className="px-5 py-3">Vehicle category</th>
                  <th scope="col" className="px-5 py-3">Route</th>
                  <th scope="col" className="px-5 py-3 text-right">Tariff</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {tariffRows.map((row) => (
                  <tr key={`${row.category}-${row.route}`} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 px-4 py-3 hover:bg-cream/60 sm:table-row sm:p-0">
                    <th scope="row" className="font-bold text-ink sm:px-5 sm:py-3.5">
                      {row.category}
                    </th>
                    <td className="col-start-1 row-start-2 text-[0.8rem] text-muted sm:px-5 sm:py-3.5 sm:text-[0.85rem]">{row.route}</td>
                    <td className="col-start-2 row-span-2 row-start-1 self-center text-right sm:px-5 sm:py-3.5">
                      {row.tariff ? (
                        <span className="font-bold">{row.tariff}</span>
                      ) : (
                        <QuoteButton
                          prefill={{ service: `${row.category} · ${row.route}` }}
                          location="tariff_table"
                          className="inline-flex items-center rounded-md bg-accent-tint px-3 py-1.5 text-[0.75rem] font-bold whitespace-nowrap text-accent-text transition-colors hover:bg-accent hover:text-white"
                        >
                          Get Latest Tariff
                        </QuoteButton>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col rounded-2xl border border-orange-200 bg-accent-tint p-5 sm:p-6">
            {rate && (
              <div className="border-b border-orange-200 pb-4">
                <p className="text-[0.72rem] font-bold text-accent-text uppercase">Published package rate</p>
                <p className="mt-1 text-3xl font-extrabold text-ink">
                  {rate.amount} <span className="text-base font-semibold text-muted">{rate.unit}</span>
                </p>
                <p className="mt-1 text-[0.8rem] text-muted">{rate.note}</p>
              </div>
            )}
            <h3 className={`${rate ? 'mt-4' : ''} flex items-center gap-2 text-[0.88rem] font-bold text-ink`}>
              <Info className="size-4 text-accent" aria-hidden="true" /> Important pricing conditions
            </h3>
            <ul className="mt-3 flex-1 space-y-2 text-[0.8rem] leading-relaxed text-muted">
              {tariffConditions.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-5 grid gap-2.5">
              <QuoteButton location="tariff_panel" className="btn btn-accent w-full">
                Send Enquiry <ArrowRight className="size-4" aria-hidden="true" />
              </QuoteButton>
              <WhatsAppLink location="tariff_panel" message="Hi, please share your latest Kashmir car rental tariff." className="btn btn-outline w-full">
                <WhatsAppIcon className="size-4 text-[#1da851]" /> Ask tariff on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
