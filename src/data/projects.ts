import type { ProjectItem } from '../types';

export const BUSINESS_CONTACT = {
  brandName: 'Aarjay Homes',
  legalName: 'Aarjay Homes Pvt. Ltd.',
  tagline: 'Quality meets expectations',
  logoBannerUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.46.24_0868a144.jpeg',
  instagramUrl: 'https://www.instagram.com/aarjayhomes2026/',
  instagramHandle: '@aarjayhomes2026',
  phoneDisplay: '+91 98470 20260',
  phoneHref: 'tel:+919847020260',
  whatsappNumber: '919847020260',
  email: 'info@aarjayhomes.in',
  officeAddress:
    'C-17, Door No. 66/4593, The Cubico, 4th Floor, Emgee Square, Opp. Padma Theatre, M. G. Road, Ernakulam - 682035',
  officeShortAddress: 'The Cubico, 4th Floor, Emgee Square, M. G. Road, Ernakulam - 682035',
  officeHours: 'Mon – Sat, 9:30 AM – 6:30 PM IST',
  licenseNumber: 'KL-EKM-BLD-2026',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_custom_villa_1796528229501.jpg';
export const ABOUT_TEAM_IMAGE = '/src/assets/images/about_construction_team_1796528232874.jpg';

export interface HeroSlide {
  id: string;
  imageUrl: string;
  kicker: string;
  headline: string;
  subcopy: string;
  projectLabel: string;
  projectMeta: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-panampilly',
    imageUrl: '/src/assets/images/hero_custom_villa_1796528229501.jpg',
    kicker: 'Aarjay Homes Pvt. Ltd. · Ernakulam, Kerala',
    headline: 'Crafting custom homes where quality meets expectations.',
    subcopy:
      'Architecture, structural engineering, and turnkey residential construction across Kochi—delivered on fixed INR budgets and guaranteed handover timelines.',
    projectLabel: 'Panampilly Signature Residence',
    projectMeta: '3,850 sq.ft · Panampilly Nagar, Kochi · 13-Month Turnkey Build',
  },
  {
    id: 'slide-kakkanad',
    imageUrl: '/src/assets/images/project_courtyard_duplex_1796528230094.jpg',
    kicker: 'Turnkey Architecture & Execution · Greater Kochi',
    headline: 'Designed for Kerala climate, built to endure generations.',
    subcopy:
      'From deep RCC piling and monsoon-grade waterproofing to bespoke sunlit courtyards, every specification is documented before groundbreaking.',
    projectLabel: 'Kakkanad Sky-Court Duplex',
    projectMeta: '4,420 sq.ft · Kakkanad, Ernakulam · Zero Change-Order Variance',
  },
  {
    id: 'slide-aluva',
    imageUrl: '/src/assets/images/project_hillside_estate_1796528232147.jpg',
    kicker: 'Dedicated Site Supervision · Local & NRI Homeowners',
    headline: 'Single-point accountability from blueprint to key handover.',
    subcopy:
      'Weekly site engineering logs, stage-linked payment verification, and a written 10-year structural warranty for families building in Kerala.',
    projectLabel: 'Aluva River-View Estate',
    projectMeta: '4,680 sq.ft · Aluva, Ernakulam · Built with Weekly NRI Walkthroughs',
  },
];

export const PROOF_METRICS = [
  {
    value: '18+',
    label: 'Years Building in Kerala',
    detail: 'Turnkey residential engineering & construction across Ernakulam',
  },
  {
    value: '142',
    label: 'Completed Residences',
    detail: 'Custom villas, duplexes, and tropical modern bungalows',
  },
  {
    value: '98.4%',
    label: 'On-Schedule Handover',
    detail: 'Tracked against fixed stage-wise construction milestones',
  },
  {
    value: '10 Yr',
    label: 'Structural Warranty',
    detail: 'Written foundation, piling & structural frame assurance',
  },
];

export interface CapabilityItem {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  description: string;
  outcome: string;
  deliverables: string[];
  imageUrl: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'cap-architecture',
    index: '01',
    shortTitle: 'Architectural Design',
    title: 'Architectural Design, 3D Visualization & Permits',
    description:
      'From geotechnical soil testing and Vastu-compliant tropical orientation to photorealistic 3D elevations and Kochi Corporation or Panchayat approvals, our architects prepare build-ready drawings before excavation begins.',
    outcome: 'Streamlined municipal clearance with zero structural rework on site.',
    deliverables: [
      'Site topography, sun-path & cross-ventilation study',
      '2D working floor plans & photorealistic 3D exteriors',
      'Corporation / Panchayat permit drawings & stability filings',
    ],
    imageUrl: '/src/assets/images/project_coastal_residence_1796528229779.jpg',
  },
  {
    id: 'cap-turnkey',
    index: '02',
    shortTitle: 'Turnkey Construction',
    title: 'Fixed-Budget Turnkey Home Construction',
    description:
      'Itemized INR bills of quantities locked before groundbreaking, ISI-certified TMT steel and ready-mix concrete grades, and dedicated site engineers issuing weekly photo logs for local and NRI homeowners.',
    outcome: '100% line-item cost transparency locked in your contract.',
    deliverables: [
      'Itemized INR material & brand specification schedule',
      'Daily senior site engineer supervision & cube testing',
      'Weekly WhatsApp photo/video progress reports for NRI owners',
    ],
    imageUrl: '/src/assets/images/about_construction_team_1796528232874.jpg',
  },
  {
    id: 'cap-engineering',
    index: '03',
    shortTitle: 'Monsoon Engineering',
    title: 'Coastal Structural & Monsoon-Grade Quality Audits',
    description:
      'Every deep RCC pile foundation, roof-slab pour, elastomeric waterproofing layer, and concealed plumbing loop passes a 48-point engineering check tailored specifically for Kerala coastal humidity and monsoons.',
    outcome: 'Backed by our transferable 10-year structural warranty.',
    deliverables: [
      'Soil-engineered piling & anti-termite perimeter treatment',
      'Multi-coat elastomeric terrace & wet-area waterproofing',
      '48-point independent quality sign-off before every stage bill',
    ],
    imageUrl: '/src/assets/images/project_hillside_estate_1796528232147.jpg',
  },
  {
    id: 'cap-interiors',
    index: '04',
    shortTitle: 'Interiors & Handover',
    title: 'Bespoke Interior Finishing & Move-In Handover',
    description:
      'Precision teak and marine-plywood joinery, thermally broken aluminum glazing, rainwater recharge pits, and KSEB/KWA utility coordination delivered cleanly with complete digital as-built drawings.',
    outcome: 'Move-in ready handover with 12-month post-occupancy servicing.',
    deliverables: [
      'Custom modular kitchens, wardrobes & architectural lighting',
      '120-point pre-handover snag, pressure & thermal inspection',
      'Complete as-built MEP maps & 12-month workmanship support',
    ],
    imageUrl: '/src/assets/images/project_minimalist_bungalow_1796528231497.jpg',
  },
];

export interface BuildStage {
  step: string;
  title: string;
  timeline: string;
  detail: string;
  checkpoint: string;
}

export const BUILD_PROCESS: BuildStage[] = [
  {
    step: '01',
    title: 'Consultation & Plot Evaluation',
    timeline: 'Week 1 – 2',
    detail:
      'On-site plot visit across Ernakulam, soil bearing assessment, setback check, and a realistic turnkey INR estimate tailored to your family layout.',
    checkpoint: 'Deliverable: Feasibility Brief & Preliminary Cost Range',
  },
  {
    step: '02',
    title: 'Architectural Design & 3D Elevation',
    timeline: 'Week 3 – 6',
    detail:
      'Iterative floor plan planning, Vastu alignment if desired, daylight simulation, and realistic 3D exterior views refined until every room feels right.',
    checkpoint: 'Deliverable: Approved 2D Floor Plans & 3D Views',
  },
  {
    step: '03',
    title: 'Approvals & Structural Drawings',
    timeline: 'Week 7 – 10',
    detail:
      'Municipal Corporation or Panchayat building permit filings, soil-matched structural reinforcement blueprints, and complete electrical/plumbing layouts.',
    checkpoint: 'Deliverable: Building Permit & Good-for-Construction Drawings',
  },
  {
    step: '04',
    title: 'Fixed INR Estimation & Agreement',
    timeline: 'Week 11 – 12',
    detail:
      'Line-by-line material brand schedule, stage-linked payment milestones, and a guaranteed construction calendar signed prior to breaking ground.',
    checkpoint: 'Deliverable: Locked INR Contract & Milestone Calendar',
  },
  {
    step: '05',
    title: 'Supervised Execution & Key Handover',
    timeline: 'Month 4 – 13',
    detail:
      'Dedicated engineer-led construction, weekly owner updates, bespoke interior finishes, 120-point snag inspection, and handover with a 10-year structural warranty.',
    checkpoint: 'Deliverable: Keys, As-Built Maps & 10-Year Warranty',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-panampilly-villa',
    title: 'Panampilly Courtyard Villa',
    category: 'Custom Villas',
    projectType: 'Custom Villa',
    location: 'Panampilly Nagar, Kochi',
    areaSqFt: '3,850 sq.ft',
    completionYear: '2026',
    durationMonths: '13 months',
    configuration: '4 Bed · 4.5 Bath · 2-Story',
    summary:
      'A cantilevered white-stucco contemporary residence framed in powder-coated navy aluminum glazing, engineered around a shaded garden terrace and natural cross-ventilation.',
    highlights: [
      'Deep RCC pile foundation engineered for Kochi coastal soil strata',
      'Double-coated elastomeric exterior finish & multi-layer terrace waterproofing',
      'Integrated 12,000-litre rainwater harvesting and recharge system',
      'Delivered 10 days ahead of fixed-contract handover schedule',
    ],
    imageUrl: '/src/assets/images/project_coastal_residence_1796528229779.jpg',
    featured: true,
  },
  {
    id: 'proj-kakkanad-duplex',
    title: 'Kakkanad Sky-Court Duplex',
    category: 'Multi-Story',
    projectType: 'Multi-Story Residence',
    location: 'Kakkanad, Ernakulam',
    areaSqFt: '4,420 sq.ft',
    completionYear: '2025',
    durationMonths: '14 months',
    configuration: '5 Bed · 5 Bath · 3-Level',
    summary:
      'A multi-generational three-level family home uniting acoustic privacy with a sunlit double-height stair gallery, textured concrete accents, and sheltered rooftop sit-out.',
    highlights: [
      'Independent elder-friendly ground-floor suite with zero-threshold access',
      'Standing-seam navy steel canopy pre-wired for 8 kW rooftop solar',
      'Custom teak and steel floating staircase with toughened glass balustrades',
      'Zero change-order variance against original itemized INR BOQ',
    ],
    imageUrl: '/src/assets/images/project_courtyard_duplex_1796528230094.jpg',
    featured: true,
  },
  {
    id: 'proj-edappally-bungalow',
    title: 'Edappally Horizontal Bungalow',
    category: 'Modern Bungalows',
    projectType: 'Modern Bungalow',
    location: 'Edappally, Kochi',
    areaSqFt: '2,860 sq.ft',
    completionYear: '2025',
    durationMonths: '10 months',
    configuration: '3 Bed · 3.5 Bath · Single-Story',
    summary:
      'A serene single-level tropical bungalow featuring wide monsoon overhangs, clerestory ventilation windows, and flush sliding glass doors opening onto a paved lawn patio.',
    highlights: [
      '6-foot cantilevered roof eaves shielding glazing from heavy monsoon rain',
      'High-clearance ceiling heights promoting passive stack cooling',
      'Dedicated inverter backup wiring and concealed multi-zone AC routing',
      'Completed in 10 months with 100% owner sign-off at first inspection',
    ],
    imageUrl: '/src/assets/images/project_minimalist_bungalow_1796528231497.jpg',
  },
  {
    id: 'proj-aluva-hillside',
    title: 'Aluva River-View Estate',
    category: 'Custom Villas',
    projectType: 'Custom Villa',
    location: 'Aluva, Ernakulam',
    areaSqFt: '4,680 sq.ft',
    completionYear: '2026',
    durationMonths: '15 months',
    configuration: '5 Bed · 5.5 Bath · Split-Level',
    summary:
      'Set on a contoured 18-cent plot overlooking green valley views, anchored by dressed natural stone retaining walls and crisp geometric white upper volumes.',
    highlights: [
      'Engineered stepped foundation with perimeter French storm-water drains',
      'Upper viewing balcony framed in corrosion-resistant navy structural steel',
      'Covered twin-car porch with dual 7.4 kW EV charging sockets',
      'Built remotely for an NRI family with weekly video walkthroughs',
    ],
    imageUrl: '/src/assets/images/project_hillside_estate_1796528232147.jpg',
  },
  {
    id: 'proj-maradu-townhome',
    title: 'Maradu Compact-Plot Residence',
    category: 'Multi-Story',
    projectType: 'Multi-Story Residence',
    location: 'Maradu, Ernakulam',
    areaSqFt: '3,240 sq.ft',
    completionYear: '2026',
    durationMonths: '12 months',
    configuration: '4 Bed · 4 Bath · 2-Story + Study',
    summary:
      'An urban custom home engineered for a 6.5-cent city plot, pairing a bright north-facing double-height living area with a quiet landscaped rear court.',
    highlights: [
      'Optimized daylight and privacy on a compact 6.5-cent Ernakulam plot',
      'Acoustic double-glazed street facade keeping interiors peaceful',
      'Column-free 30-foot living-dining span via structural frame design',
      'Complete corporation occupancy certification delivered at handover',
    ],
    blueprintVariant: 'elevation-a',
  },
  {
    id: 'proj-tripunithura-court',
    title: 'Tripunithura Veranda Plan',
    category: 'Modern Bungalows',
    projectType: 'Modern Bungalow',
    location: 'Tripunithura, Kochi',
    areaSqFt: '2,650 sq.ft',
    completionYear: '2025',
    durationMonths: '9.5 months',
    configuration: '3 Bed · 3 Bath · Courtyard Plan',
    summary:
      'An L-shaped single-level residence organized around an open-to-sky internal courtyard, engineered for low maintenance and effortless family living.',
    highlights: [
      'Vastu-aligned eastern entry veranda with shaded sit-out',
      'Private primary bedroom wing separated from guest rooms',
      'Weather-shield exterior plaster system with anti-fungal primer coat',
      'Handed over within budget with complete digital electrical & plumbing maps',
    ],
    blueprintVariant: 'elevation-b',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'We live abroad and worried about managing our Panampilly Nagar build from overseas. Aarjay Homes sent weekly engineering photos, stuck to our signed INR bill of quantities, and handed over the keys 10 days early.',
    name: 'Suresh & Divya Menon',
    role: 'Homeowners, Panampilly Courtyard Villa',
    metric: '3,850 sq.ft · Completed in 13 Months',
  },
  {
    quote:
      'From piling work to monsoon waterproofing and interior woodwork, their site engineers never compromised on material grades. True to their motto, quality genuinely met every expectation.',
    name: 'George Kurian',
    role: 'Homeowner, Kakkanad Sky-Court Duplex',
    metric: '4,420 sq.ft · Zero Cost Overruns',
  },
  {
    quote:
      'Our parents needed a single-level home in Edappally that stayed naturally cool through summer and completely dry through June monsoons. The Aarjay Homes architects nailed the overhangs and cross-ventilation.',
    name: 'Dr. Rekha & Sanjay Varma',
    role: 'Homeowners, Edappally Horizontal Bungalow',
    metric: '2,860 sq.ft · Handed Over in 10 Months',
  },
];

export const BUDGET_RANGES = [
  '₹45 Lakhs – ₹75 Lakhs',
  '₹75 Lakhs – ₹1.2 Crore',
  '₹1.2 Crore – ₹2.0 Crore',
  '₹2.0 Crore – ₹3.5 Crore',
  '₹3.5 Crore+',
];
