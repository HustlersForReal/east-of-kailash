export interface SolutionDoc {
  name: string;
  link: string;
}

export interface SolutionData {
  title: string;
  helpHeading: string;
  helpWith: string[];
  documents: SolutionDoc[];
  package: {
    name: string;
    description: string;
  };
  testimonial: {
    quote: string;
    author: string;
  };
}

const coreDocs: SolutionDoc[] = [
  { name: 'Property Search', link: '/property-search' },
  { name: 'Circle Rate Check', link: '/circle-rates' },
  { name: 'MCD Booked Check', link: '/mcd-booked' },
  { name: 'Submit Your Requirement', link: '/submit-your-requirement' },
];

export const solutionSlugs = [
  'buyer',
  'seller',
  'nri',
  'landlord',
  'tenant',
  'developer',
  'real-estate-professional',
] as const;

export const solutionsData: Record<string, SolutionData> = {
  buyer: {
    title: 'Buyer',
    helpHeading: 'We Will Help You Become The Absolute Owner With',
    helpWith: [
      'Title Due Diligence Report',
      'Agreement To Sell',
      'Sale Deed Registration',
      'Property Mutation',
      'Electricity Mutation',
      'Water Mutation',
      'Valuation Report (Fair Market Value)',
      'Tax Exemptions',
      'Flexible Loan Guidance',
      'Other Case Specific Deeds, Documents And Approvals',
    ],
    documents: coreDocs,
    package: { name: 'Buyer Package', description: 'Complete end-to-end process handling in Pincode 110065.' },
    testimonial: {
      quote: 'I could not figure out how to save on taxes and handle all the paperwork for my property purchase. Then I reached out to EastOfKailash.com. They saved me Rs 2.40 lacs in taxes and handled the entire execution smoothly.',
      author: 'Verified Client, East of Kailash',
    },
  },
  seller: {
    title: 'Seller',
    helpHeading: 'We Will Help You Sell Legally With',
    helpWith: [
      'No Objection Certificate',
      'Encumbrance Certificate',
      'Structural Stability Certificate',
      'No Dues Certificate',
      'Red Stamp Removal',
      'Regularisation Certificate',
      'De-Sealing Assistance',
      'Property Mutation',
      'Electricity Mutation',
      'Water Mutation',
      'Substitution',
      'Valuation Report (Capital Gains)',
      'Tax Exemptions',
      'Other Case Specific Deeds, Documents And Approvals',
    ],
    documents: coreDocs,
    package: { name: 'Seller Package', description: 'Complete end-to-end process handling in Pincode 110065.' },
    testimonial: {
      quote: 'I was stuck trying to get all the NOCs and clearances to sell my property. Nothing was moving forward. Then I contacted EastOfKailash.com. They managed my clearance documents and NOC like clockwork and I closed the deal stress-free.',
      author: 'Verified Client, Block C',
    },
  },
  nri: {
    title: 'NRI',
    helpHeading: 'We Will Help You Manage Your Property From Anywhere With',
    helpWith: [
      'Remote Property Verification',
      'Power Of Attorney Drafting And Registration',
      'Sale Deed And Agreement To Sell',
      'Property Mutation And Utility Transfers',
      'Rental Management And Rent Agreement',
      'Tax And Capital Gains Guidance',
      'MCD And DDA Liaisoning',
      'Other Case Specific Deeds, Documents And Approvals',
    ],
    documents: coreDocs,
    package: { name: 'NRI Package', description: 'Complete end-to-end process handling for overseas property owners.' },
    testimonial: {
      quote: 'I could not travel to Delhi for my property paperwork. The EastOfKailash.com team handled verification, documents and registration remotely, with every update shared on WhatsApp.',
      author: 'Verified NRI Client',
    },
  },
  landlord: {
    title: 'Landlord',
    helpHeading: 'We Will Help You Rent Or Lease Legally With',
    helpWith: [
      'Rent And Lease Agreement, Landlord Centric',
      'Tenant Verification',
      'Security Deposit Negotiation',
      'Possession Letter',
      'Tax Exemptions On Rent Earned',
    ],
    documents: coreDocs,
    package: { name: 'Landlord Package', description: 'Complete end-to-end process handling in Pincode 110065.' },
    testimonial: {
      quote: 'My tenant kept delaying the agreement and I did not know how to draft a proper rent contract. Then I went to EastOfKailash.com. They drafted an airtight rent agreement and got it stamped within days.',
      author: 'Verified Client, Block A',
    },
  },
  tenant: {
    title: 'Tenant',
    helpHeading: 'We Will Help You Rent Or Lease Legally With',
    helpWith: [
      'Rent And Lease Agreement, Tenant Centric',
      'Security Deposit Negotiation',
      'Possession Letter',
      'Tax Exemptions On Rent Paid',
      'Flexible Loan Guidance',
    ],
    documents: coreDocs,
    package: { name: 'Tenant Package', description: 'Complete end-to-end process handling in Pincode 110065.' },
    testimonial: {
      quote: 'It was my first time renting in Delhi and I was completely lost with the deposit terms and clauses. Then I reached EastOfKailash.com. They protected my deposit terms and explained every clause before I signed.',
      author: 'Verified Client, DDA Flats',
    },
  },
  developer: {
    title: 'Builder/Developer',
    helpHeading: 'What We Help You With',
    helpWith: [
      'Complete Bulk Title And Property Verification',
      'Drafting Builder Buyer Agreements',
      'Liaisoning With Government Authorities For Approvals',
      'Tax Reduction Advisory On Projects',
      'Final Deed Validation And Bulk Registration',
    ],
    documents: coreDocs,
    package: { name: 'Builder/Developer Package', description: 'Complete end-to-end process handling for bulk projects.' },
    testimonial: {
      quote: 'We had 40 units to register and the paperwork was not moving at all. Then we brought in EastOfKailash.com. They handled the bulk approvals and registrations end-to-end, saving us months of work.',
      author: 'Verified Developer Client',
    },
  },
  'real-estate-professional': {
    title: 'Real Estate Professional',
    helpHeading: 'What We Help You With',
    helpWith: [
      'Government Approvals',
      'Complex Liaisoning',
      'Bulk Order Handling',
      'One Stop Shop For All',
      'Deed, Documents Drafting And Registration',
    ],
    documents: coreDocs,
    package: { name: 'Real Estate Professional Package', description: 'Complete end-to-end process handling for your clients.' },
    testimonial: {
      quote: 'I kept referring clients to different vendors but the complex liaisoning was never done right. Then I started sending everyone to EastOfKailash.com. Now every registration and approval gets done flawlessly.',
      author: 'Verified Professional Client',
    },
  },
};
