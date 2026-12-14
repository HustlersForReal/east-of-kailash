'use client';

import { useState } from 'react';


import Link from 'next/link';
import { Home as HomeIcon, BadgeIndianRupee, Key, Users, Globe, FileCheck, FileSignature, Landmark, Hammer, Truck, Wallet, Handshake, Scale, PenLine, Ruler, Building2, HardHat, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '@/lib/data';
import { site } from '@/lib/site';
import { WhatsAppLink } from './WhatsAppLink';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home: HomeIcon,
  BadgeIndianRupee,
  Key,
  Users,
  Globe,
  FileCheck,
  FileSignature,
  Landmark,
  Hammer,
  Truck,
  Wallet,
  Handshake,
  Scale,
  PenLine,
  Ruler,
  Building: Building2,
  HardHat,
  Briefcase,
};

function ServiceCard({ service }: { service: typeof servicesData[number] }) {
  const Icon = iconMap[service.icon] || HomeIcon;
  const classes = "group flex items-start gap-4 px-5 sm:px-6 py-5 sm:py-6 bg-white border-[3px] border-primary-navy hover:border-gold-accent hover:shadow-md transition-all duration-200 cursor-pointer";
  const content = (
    <>
      <div className="w-11 h-11 rounded-lg bg-primary-navy flex items-center justify-center shrink-0 group-hover:bg-gold-accent transition-colors">
        <Icon className="w-5 h-5 text-white group-hover:text-primary-navy transition-colors" />
      </div>
      <div className="min-w-0 flex-1 pt-0.5">
        <h3 className="text-sm sm:text-base font-bold text-primary-navy mb-1 group-hover:text-gold-accent transition-colors leading-snug">
          {service.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-secondary-text leading-relaxed">
          {service.description}
        </p>
      </div>
      <ArrowRight className="w-5 h-5 text-secondary-text/40 group-hover:text-gold-accent group-hover:translate-x-1 transition-all shrink-0 self-center" />
    </>
  );

  if (roleSlugs.includes(service.slug)) {
    return (
      <Link href={`/solutions/${service.slug}`} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <WhatsAppLink message={`Hello ${site.name}, ${service.message}`} className={classes}>
      {content}
    </WhatsAppLink>
  );
}

const roleSlugs = ['buyer', 'seller', 'nri', 'landlord', 'tenant', 'developer', 'real-estate-professional'];

const roleCards = [
  { slug: 'buyer', title: 'I am a Buyer', description: 'From exceptional professional advice to getting the right price.', icon: 'Home', message: 'I want to buy a property' },
  { slug: 'seller', title: 'I am a Seller', description: 'From selling your property to buying a new one.', icon: 'BadgeIndianRupee', message: 'I want to sell my property' },
  { slug: 'nri', title: 'I am a NRI', description: 'From NRI property assistance to compliances for maximum tax exemptions.', icon: 'Globe', message: 'I need NRI property assistance' },
  { slug: 'landlord', title: 'I am a Landlord', description: 'From finding the right tenant to registering a rent agreement.', icon: 'Key', message: 'I want to rent out my property' },
  { slug: 'tenant', title: 'I am a Tenant', description: 'From finding a good property to planning to buy your first one.', icon: 'Users', message: 'I want to rent a property' },
  { slug: 'developer', title: 'I am a Builder/Developer', description: 'From bulk registrations to government approvals for your projects.', icon: 'HardHat', message: 'I need builder and developer assistance' },
  { slug: 'real-estate-professional', title: 'I am a Real Estate Professional', description: 'From client documentation to complex liaisoning and bulk registration.', icon: 'Building', message: 'I need real estate professional assistance' },
];

const legalDocServices = [
  'All Deeds Drafting & Registration',
  'Property Verification',
  'Sale Deed',
  'Gift Deed',
  'Relinquishment Deed',
  'Rent Agreement',
  'No Objection Certificate (NOC)',
  'Valuation Report',
  'Mutation',
  'Real Estate Liaisoning',
  'MCD / DDA / L&DO / NDMC',
  'Regularisation',
  'Property Tax Assessment',
  'Surviving Member Certificate',
  'Plan Sanctioning',
  'Residential / Commercial / Industrial',
  'Capital Gain',
  'Structural Stability Certificate',
  'Renovation',
  'Relocation',
  'Property Filming',
  'Vaastu Consultation',
  'NRI Property Assistance',
  'Buy / Sell / Rent At Minimum Commission',
  'A To Z Buying / Selling Assistance',
];

export function OurServices() {
  const roles = roleCards;
  const moreServiceCards = [
    { slug: 'renovation', title: 'I Need Renovation', description: 'From renovation to vastu consultation.', icon: 'Hammer', message: 'I need renovation assistance' },
    { slug: 'relocation', title: 'I Need Relocation', description: 'From relocation to new home settlement.', icon: 'Truck', message: 'I need relocation assistance' },
    { slug: 'loan-tax', title: 'I Need Loan/Tax Assistance', description: 'From taking a loan to paying the capital gain tax.', icon: 'Wallet', message: 'I need loan or tax assistance' },
  ];

  const authorities = [{"name":"MCD","full":"Municipal Corporation of Delhi","services":["Building plan drafting & sanctioning","Regularisation (red stamp / blacklist removal)","Completion Certificate (C.C.)","Demolition protection","Plan sanctioning","Occupancy Certificate","Property Tax Assessment"]},{"name":"DDA","full":"Delhi Development Authority","services":["Freehold conversion","Land use conversion (CLU)","Mutation at DDA","Departmental permissions","Auction assistance","DDA allotment transfer"]},{"name":"SRO","full":"Sub-Registrar Office","services":["All deed registration","Title verification","Will registration","Succession certificate","Power of Attorney registration","Encumbrance Certificate"]},{"name":"L&DO","full":"Land & Development Office","services":["Leasehold to Freehold conversion","Ground rent clearance","No Objection Certificate (NOC)","Mutation at L&DO","Premium payment assistance","Substitution of property"]},{"name":"NDMC","full":"New Delhi Municipal Council","services":["Lutyens Delhi area services","Special area clearances","Premium property documentation","Building plan approval","Occupancy Certificate"]},{"name":"Property Tax","full":"Property Tax Department","services":["Tax assessment","Amnesty scheme benefits","Revenue records","Mutation of property","Tax clearance certificate"]},{"name":"RERA","full":"Real Estate Regulatory Authority","services":["Project registration","Complaint filing","Builder compliance","Buyer protection","Refund claims"]},{"name":"DJB","full":"Delhi Jal Board","services":["Water connection","Sewer connection","No dues certificate","Connection transfer","Bill correction"]},{"name":"BSES/TPDDL","full":"Power Distribution Companies","services":["New connection","Load enhancement","Name transfer","No dues certificate","Meter correction"]},{"name":"Delhi Police","full":"Delhi Police Authorities","services":["Property verification NOC","Tenant verification","Security clearance","Character certificate","Arms license property verification"]}];
  const [activeAuthority, setActiveAuthority] = useState(0);
  const active = authorities[activeAuthority];

  const groups = [
    { title: 'Buyer, Seller & More', items: roles, hideHeading: true },
    { title: 'More Services', items: moreServiceCards },
  ];

  return (
    <section id="services" className="py-14 sm:py-20 md:py-24 lg:py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-navy mb-4 sm:mb-6 tracking-tight leading-[1.1]">
            What Can We Help You With?
          </h2>
          <p className="text-secondary-text text-base sm:text-lg leading-relaxed">
            Whatever your property need is, we have got you covered. From beginning till the end every step with EastOfKailash.com is handled with care and total discretion.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.title} className="mb-12 sm:mb-14 last:mb-0">
            {!group.hideHeading && (
              <h3 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-primary-navy sm:text-2xl">
                <span className="h-7 w-1.5 shrink-0 bg-gold-accent sm:h-8" />
                {group.title}
              </h3>
            )}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {group.items.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
            {group.hideHeading && (
              <div id="government-approvals" className="mt-8 scroll-mt-24 border-[3px] border-primary-navy border-t-[6px] border-t-gold-accent bg-page-bg p-5 sm:p-7">
                <div className="mb-5 flex items-center gap-3 border-b border-border-color pb-4">
                  <span className="h-6 w-1.5 shrink-0 bg-gold-accent sm:h-7" />
                  <h3 className="text-lg font-extrabold tracking-tight text-primary-navy sm:text-xl">
                    Government Approvals / Property Liaisoning
                  </h3>
                </div>
                <div className="thin-scroll scrollbar-hide -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
                  {authorities.map((a, i) => (
                    <button
                      key={a.name}
                      type="button"
                      onClick={() => setActiveAuthority(i)}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:px-5 sm:text-sm ${i === activeAuthority ? 'bg-primary-navy text-gold-accent' : 'border border-primary-navy bg-white text-primary-navy hover:bg-gold-accent/10'}`}
                    >
                      {a.name}
                    </button>
                  ))}
                </div>
                <div className="border-[3px] border-primary-navy bg-white p-5 sm:p-6">
                  <h4 className="text-base font-extrabold text-primary-navy sm:text-lg">{active.full} ({active.name})</h4>
                  <div className="mb-4 mt-2 h-1 w-12 bg-gold-accent" />
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {active.services.map((service) => (
                      <li key={service} className="flex items-start gap-2 bg-page-bg px-3 py-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-accent" />
                        <span className="text-xs font-medium leading-snug text-secondary-text sm:text-sm">{service}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-border-color pt-4 text-center">
                    <WhatsAppLink
                      message={`*Hello, EastOfKailash.com! I need liaisoning help at ${active.name}*`}
                      className="inline-flex items-center justify-center border-[3px] border-primary-navy bg-gold-accent px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-primary-navy hover:text-white sm:text-sm"
                    >
                      Consult For {active.name} Work
                    </WhatsAppLink>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <Link href="/authority-wise-services" className="inline-flex items-center gap-2 border-[3px] border-primary-navy bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-navy transition-colors hover:border-gold-accent hover:bg-gold-accent sm:text-sm">
                    View All Authorities <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

          </div>
        ))}

        {/* End-To-End Property & Legal Support subsection — temporarily hidden.
        <div className="mt-14 sm:mt-16 pt-10 sm:pt-12 border-t border-border-color">
          <h3 className="flex items-center gap-3 sm:gap-4 text-2xl sm:text-3xl font-bold text-primary-navy tracking-tight leading-[1.1] mb-8 sm:mb-10">
            <span className="inline-block h-7 sm:h-8 w-1 sm:w-1.5 bg-gold-accent shrink-0" />
            End-To-End Property & Legal Support
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3">
            {legalDocServices.map((item, i) => (
              <WhatsAppLink
                key={item}
                message={`Hello EastOfKailash.com, I need assistance with ${item}.`}
                className="group flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-3 sm:py-3.5 bg-primary-navy hover:bg-gold-accent transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[10px] sm:text-[11px] font-black tracking-wider text-gold-accent/70 group-hover:text-primary-navy/60 transition-colors shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-[13px] font-semibold text-white group-hover:text-primary-navy transition-colors leading-snug">
                  {item}
                </span>
              </WhatsAppLink>
            ))}
          </div>
        </div>
        */}
      </div>
    </section>
  );
}
