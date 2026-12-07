'use client';

import { useState } from 'react';
import { Scale, FileText, Search, ArrowRight, Info } from 'lucide-react';
import { WhatsAppLink } from '@/components/WhatsAppLink';

const deeds: [string, string, string][] = [["Sale Deed Registration","Complete drafting & registration","A sale deed is a registered legal document that transfers ownership of immovable property from seller to buyer. Registration at the Sub-Registrar office is compulsory and the deed is conclusive proof of ownership."],["Gift Deed","Blood relation transfer","A gift deed transfers property without monetary consideration, usually between family members. It attracts lower stamp duty in Delhi and becomes irrevocable once accepted by the donee."],["Will / Will Registration","Drafting & securing","A will lays out the distribution of your assets after your life. Registration is optional but stores it in government records and gives it stronger evidentiary weight in court."],["Partition Deed","Asset division","A partition deed divides jointly owned property among co-owners and converts joint ownership into individual shares. Registration makes the division legally enforceable."],["General Power of Attorney","GPA drafting","A GPA authorises someone to act for you in property matters, useful for NRIs and elderly owners. The scope of authority must be defined precisely to prevent misuse."],["Rent / Lease Agreement","Standard drafting","A rent agreement defines rent, lease duration and occupancy terms between landlord and tenant. Registration is mandatory when the lease exceeds 12 months."],["Relinquishment Deed","Share release","A relinquishment deed lets a co-owner surrender their share in inherited property in favour of another heir. It applies only to inherited property and must be registered."],["Conveyance Deed","Ownership transfer","A conveyance deed transfers ownership rights from transferor to transferee and covers sale, gift, exchange or lease. Registration and stamp duty are mandatory."],["Release Deed","Encumbrance release","A release deed discharges a property from a mortgage, trust or encumbrance. Registration at the Sub-Registrar office makes it legally enforceable."],["Rectification Deed","Error correction in deeds","A rectification deed corrects factual errors in a registered document such as a sale deed. It needs consent of all original parties and must be registered."],["Exchange Deed","Property swap agreement","An exchange deed lets two parties swap immovable properties without monetary consideration. Stamp duty applies to the market value of both properties."],["Trust Deed","Trust creation","A trust deed creates a trust and defines trustee powers, beneficiary rights and property management terms. Registration is compulsory where the trust holds immovable property."],["Adoption Deed","Legal adoption document","An adoption deed formalises legal adoption and records the child's rights to inheritance from adoptive parents. It is key evidence of the parent-child relationship."],["Collaboration Deed","Joint development agreement","A collaboration deed between landowner and developer sets out roles, costs, area sharing and project timelines for joint development of a property."],["Mortgage Deed","Loan security deed","A mortgage deed creates a charge on property as security for a loan. Registration is mandatory and the charge is reflected in the Encumbrance Certificate."],["Agreement to Sell","Bana/Bayana agreement","An agreement to sell records the terms of a property sale before the final deed. It does not transfer ownership but binds both parties to the agreed deal."]];
const documents: [string, string, string][] = [["Mutation Certificate","Name change in govt records","Mutation records the transfer of property title in government records after a sale, gift or inheritance."],["NOC","No Objection Certificate","An NOC confirms that a property has no pending objection from the concerned authority or co-owner."],["Surviving Member Certificate","Legal heir certificate","This certificate records the surviving family members for succession and inheritance purposes."],["Structural Stability Certificate","Building safety certificate","A structural stability certificate confirms that a building is safe for occupation and further work."],["Encumbrance Certificate","Property history report","An encumbrance certificate shows the registration history of a property and any existing charges."],["Valuation Report","Property valuation","A valuation report states the fair market value of a property for sale, capital gains or loan needs."],["Freehold Conversion","Leasehold to freehold","Freehold conversion converts a leasehold property into a freehold title with the concerned authority."],["Regularisation","Legalise unauthorized construction","Regularisation legalises unauthorized construction after approval and payment of the required charges."]];

export default function DeedsClient() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filter = (rows: [string, string, string][]) =>
    q ? rows.filter(([n, s, d]) => (n + ' ' + s + ' ' + d).toLowerCase().includes(q)) : rows;

  const sections = [
    { title: 'Deeds', icon: <Scale className="h-7 w-7 text-gold-accent" />, items: filter(deeds) },
    { title: 'Certificates & Reports', icon: <FileText className="h-7 w-7 text-gold-accent" />, items: filter(documents) },
  ];

  return (
    <div className="min-h-screen bg-page-bg">
      <section className="border-b-[6px] border-gold-accent bg-primary-navy px-4 pb-14 pt-24 text-center text-white">
        <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          A Deed Is More Than A Document
        </h1>
        <p className="mx-auto max-w-3xl text-base text-white/80 sm:text-lg">
          It is your written record with the government. Get it drafted, reviewed and registered by experts who know building bye-laws and government regulations.
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <div className="flex items-center gap-2 border-[3px] border-gold-accent bg-white px-4 py-3">
            <Search className="h-5 w-5 shrink-0 text-primary-navy" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search deeds and documents..."
              className="w-full bg-transparent text-sm text-primary-navy outline-none placeholder:text-secondary-text/60 sm:text-base"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {sections.map((sec, si) => (
            <div key={sec.title} className="mb-12 sm:mb-16 last:mb-0">
              <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-primary-navy bg-primary-navy sm:h-14 sm:w-14">
                  {sec.icon}
                </div>
                <h2 className="text-xl font-extrabold text-primary-navy sm:text-3xl">{sec.title}</h2>
                <div className="ml-3 hidden h-[2px] flex-1 bg-gold-accent/40 sm:block" />
              </div>

              {si === 0 && sec.items.find(([n]) => n === 'Sale Deed Registration') && !q && (
                <div className="mb-6 border-[3px] border-gold-accent bg-primary-navy p-5 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white sm:text-2xl">Sale Deed Registration</h3>
                      <p className="text-sm text-white/70">Complete drafting &amp; registration</p>
                    </div>
                    <span className="border border-gold-accent bg-gold-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-navy">
                      Signature Service
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-white/20 pt-4">
                    <WhatsAppLink
                      message="Hello EastOfKailash.com, I Want To Get My Deed Registered."
                      className="inline-flex items-center gap-1.5 border-[3px] border-gold-accent bg-gold-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-navy transition-colors hover:bg-primary-navy hover:text-white sm:text-sm"
                    >
                      <Info className="h-4 w-4" /> Know More
                    </WhatsAppLink>
                    <WhatsAppLink
                      message="Hello EastOfKailash.com, I Want To Consult An Expert For Property Deed/Document."
                      className="inline-flex items-center gap-1.5 border-[3px] border-gold-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-accent transition-colors hover:bg-gold-accent hover:text-primary-navy sm:text-sm"
                    >
                      Connect With An Expert <ArrowRight className="h-4 w-4" />
                    </WhatsAppLink>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sec.items
                  .filter(([n]) => q || n !== 'Sale Deed Registration')
                  .map(([name, sub, desc]) => (
                    <div key={name} className="flex flex-col border-[3px] border-primary-navy bg-white p-5 transition-colors hover:border-gold-accent sm:p-6">
                      <h3 className="text-base font-bold text-primary-navy sm:text-lg">{name}</h3>
                      <p className="mt-1 text-xs font-semibold text-gold-accent sm:text-sm">{sub}</p>
                      <p className="mt-3 flex-1 text-xs leading-relaxed text-secondary-text sm:text-sm">{desc}</p>
                      <div className="mt-4 border-t border-border-color pt-3">
                        <WhatsAppLink
                          message={`Hello EastOfKailash.com, I Want To Know More About ${name}.`}
                          className="inline-flex items-center gap-1.5 border-[3px] border-primary-navy bg-gold-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-primary-navy hover:text-white"
                        >
                          <Info className="h-3.5 w-3.5" /> Know More
                        </WhatsAppLink>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}

          {sections.every((s) => s.items.length === 0) && (
            <p className="py-12 text-center text-lg font-bold text-primary-navy">Nothing found for &ldquo;{query}&rdquo;</p>
          )}

          <p className="mt-10 bg-page-bg p-3 text-center text-xs text-secondary-text sm:text-sm">
            All deeds and documents are handled by experts. Final scope is shared before work begins.
          </p>
        </div>
      </section>
    </div>
  );
}
