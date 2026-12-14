import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import { WhatsAppLink } from '@/components/WhatsAppLink';

export const metadata: Metadata = pageMetadata({
  title: 'Authority Wise Services',
  description: 'Government approvals and liaisoning across MCD, DDA, L&DO, SRO, NDMC, Property Tax, RERA, BSES, DJB and Delhi Police in East of Kailash, Blocks A to G and Pincode 110065.',
  path: '/authority-wise-services',
});

const authorities = [
  {
    "name": "MCD",
    "full": "Municipal Corporation of Delhi",
    "services": [
      "Building plan drafting & sanctioning",
      "Regularisation (red stamp / blacklist removal)",
      "Completion Certificate (C.C.)",
      "Demolition protection",
      "Plan sanctioning",
      "Occupancy Certificate",
      "Property Tax Assessment"
    ]
  },
  {
    "name": "DDA",
    "full": "Delhi Development Authority",
    "services": [
      "Freehold conversion",
      "Land use conversion (CLU)",
      "Mutation at DDA",
      "Departmental permissions",
      "Auction assistance",
      "DDA allotment transfer"
    ]
  },
  {
    "name": "SRO",
    "full": "Sub-Registrar Office",
    "services": [
      "All deed registration",
      "Title verification",
      "Will registration",
      "Succession certificate",
      "Power of Attorney registration",
      "Encumbrance Certificate"
    ]
  },
  {
    "name": "L&DO",
    "full": "Land & Development Office",
    "services": [
      "Leasehold to Freehold conversion",
      "Ground rent clearance",
      "No Objection Certificate (NOC)",
      "Mutation at L&DO",
      "Premium payment assistance",
      "Substitution of property"
    ]
  },
  {
    "name": "NDMC",
    "full": "New Delhi Municipal Council",
    "services": [
      "Lutyens Delhi area services",
      "Special area clearances",
      "Premium property documentation",
      "Building plan approval",
      "Occupancy Certificate"
    ]
  },
  {
    "name": "Property Tax",
    "full": "Property Tax Department",
    "services": [
      "Tax assessment",
      "Amnesty scheme benefits",
      "Revenue records",
      "Mutation of property",
      "Tax clearance certificate"
    ]
  },
  {
    "name": "RERA",
    "full": "Real Estate Regulatory Authority",
    "services": [
      "Project registration",
      "Complaint filing",
      "Builder compliance",
      "Buyer protection",
      "Refund claims"
    ]
  },
  {
    "name": "DJB",
    "full": "Delhi Jal Board",
    "services": [
      "Water connection",
      "Sewer connection",
      "No dues certificate",
      "Connection transfer",
      "Bill correction"
    ]
  },
  {
    "name": "BSES/TPDDL",
    "full": "Power Distribution Companies",
    "services": [
      "New connection",
      "Load enhancement",
      "Name transfer",
      "No dues certificate",
      "Meter correction"
    ]
  },
  {
    "name": "Delhi Police",
    "full": "Delhi Police Authorities",
    "services": [
      "Property verification NOC",
      "Tenant verification",
      "Security clearance",
      "Character certificate",
      "Arms license property verification"
    ]
  }
];

export default function AuthorityWiseServicesPage() {
  return (
    <div className="min-h-screen bg-page-bg">
      <section className="border-b-[6px] border-gold-accent bg-primary-navy px-4 pb-16 pt-24 text-center text-white">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          Authority Wise Services
        </h1>
        <p className="mx-auto max-w-3xl text-base text-white/80 sm:text-lg">
          Complex government approvals and liaisoning assistance across all building authorities - MCD, DDA, L&DO, SRO, NDMC, Property Tax Department, RERA, BSES, DJB and Delhi Police.
        </p>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {authorities.map((a) => (
            <div key={a.name} className="flex flex-col border-[3px] border-primary-navy border-t-[6px] border-t-gold-accent bg-white p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-primary-navy sm:text-xl">{a.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-accent">{a.full}</p>
              <div className="my-4 h-1 w-12 bg-gold-accent" />
              <ul className="flex-1 space-y-2">
                {a.services.map((service) => (
                  <li key={service} className="flex items-start gap-2 bg-page-bg px-3 py-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-accent" />
                    <span className="text-xs font-medium leading-snug text-secondary-text sm:text-sm">{service}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 text-center">
                <WhatsAppLink
                  message={`*Hello, EastOfKailash.com! I need liaisoning help at ${a.name}*`}
                  className="inline-flex items-center justify-center border-[3px] border-primary-navy bg-gold-accent px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-primary-navy hover:text-white sm:text-sm"
                >
                  Consult For {a.name} Work
                </WhatsAppLink>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
