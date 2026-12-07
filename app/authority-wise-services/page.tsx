import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { WhatsAppLink } from '@/components/WhatsAppLink';

export const metadata: Metadata = pageMetadata({
  title: 'Authority Wise Services in East of Kailash',
  description: 'Government approvals and liaisoning across MCD, DDA, L&DO, SRO, NDMC, Property Tax Department, BSES and DJB in East of Kailash, Blocks A to G and Pincode 110065.',
  path: '/authority-wise-services',
});

const authorities = [
  { name: 'MCD', full: 'Municipal Corporation of Delhi', services: 'Building plans, regularisation, completion certificate, de-sealing' },
  { name: 'DDA', full: 'Delhi Development Authority', services: 'Freehold, land use, mutation, auctions' },
  { name: 'L&DO', full: 'Land & Development Office', services: 'Freehold, NOC, mutation, substitution' },
  { name: 'SRO', full: 'Sub-Registrar Office', services: 'Deed registration, title verification, red stamp removal, certified true copies' },
  { name: 'NDMC', full: 'New Delhi Municipal Council', services: 'Completion certificate, building plan sanction, special area clearances' },
  { name: 'Property Tax Department', full: 'Property Tax Department, Delhi', services: 'Tax assessment, amnesty scheme, mutation, lost tax records' },
  { name: 'BSES / BRPL', full: 'BSES Rajdhani Power Limited', services: 'Electricity connection, name transfer, load enhancement' },
  { name: 'DJB', full: 'Delhi Jal Board', services: 'Water and sewerage connection, name transfer, approvals' },
];

export default function AuthorityWiseServicesPage() {
  return (
    <div className="min-h-screen bg-page-bg">
      <section className="border-b-[6px] border-gold-accent bg-primary-navy px-4 pb-16 pt-24 text-center text-white">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          Authority Wise Services
        </h1>
        <p className="mx-auto max-w-3xl text-base text-white/80 sm:text-lg">
          Complex government approvals and liaisoning assistance across all building authorities - MCD, L&DO, SRO, NDMC, DDA, Property Tax Department, BSES, DJB, ETC.
        </p>
      </section>
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {authorities.map((a) => (
            <div key={a.name} className="flex flex-col border-[3px] border-primary-navy bg-white p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-primary-navy sm:text-xl">{a.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-accent">{a.full}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-text">{a.services}</p>
              <WhatsAppLink
                message={`Hello ${site.name}, I Need Assistance For ${a.full}.`}
                className="mt-5 inline-flex items-center justify-center border-[3px] border-primary-navy bg-primary-navy px-4 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-gold-accent hover:bg-gold-accent hover:text-primary-navy"
              >
                Get Help
              </WhatsAppLink>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
