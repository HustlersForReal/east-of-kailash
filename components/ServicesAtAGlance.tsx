const services = [
  'Property Sale',
  'Property Purchase',
  'Property Renting/Leasing',
  'Property Collaboration',
  'Property Renovation',
  'Property Loan Assistance',
  'Property Disputes',
  'Property Deals of Old & Delapitated Properties',
  'Property NOC',
  'Property Valuation Report',
  'Property Mutation',
  'Property Freehold',
  'Property Tax Assessment',
  'Property Title Verification',
  'Property Regularisation',
  'Property De-Sealing',
  'Property Unbooking (Red Stamp Removal)',
  'Property Encumbrance Certificate',
  'Property Structural Stability Certificate',
  'Property Completion Certificate (C.C)',
  'All Property Deed Registration',
  'Will Probate',
  'DJB (Delhi Jal Board) Assistance',
  'BRPL (BSES Rajdhani Power Limited) Assistance',
  'Everything Across Every Building Authority',
];

export function ServicesAtAGlance() {
  return (
    <section id="services-at-a-glance" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <span className="mb-3 block text-[11px] font-semibold uppercase tracking-widest text-gold-accent sm:text-xs">Everything Property</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-primary-navy sm:text-4xl">Our Services At A Glance</h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {services.map((service) => (
            <div key={service} className="flex items-center gap-3 border-[3px] border-primary-navy bg-white px-5 py-4 transition-colors hover:border-gold-accent">
              <span className="h-2.5 w-2.5 shrink-0 bg-gold-accent" />
              <span className="text-sm font-bold text-primary-navy sm:text-base">{service}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
