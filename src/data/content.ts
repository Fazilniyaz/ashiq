import { ServiceItem, ClientType, FeatureBenefit, ProcessStep } from '../types';

export const HERO_DATA = {
  titlePrimary: 'Cleaner Spaces.',
  titleSecondary: 'Healthier Workplaces.',
  description:
    'Professional cleaning and facility management services tailored for high-end commercial properties. We deliver hygienic excellence with visible, sustainable action.',
  heroImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMXagzwMRMEyLxN_Bp9kI37svL-R4H5cAwxGqp_WIrmjGualZZD7KLcHLnl6ap_Ip0CvbUzUe_tMegQgpJisiSbmqq6Lbbz9dVp2to5C0CO4nqjNWa9adYtwpd473AIAYtqT092Mx7DK_efGFm0f4APXTBTOjHC62HKfvrVGOv5IHIlPcaETmbnEg_bm43UVKFM0aq4rSCo8OkZPkifNRSyIH6A5I0ARoRZrNADCI2g-jiseWCNL5n',
  phone: '+91 78712 11642',
  email: 'info@totalfmc.com',
  address: '123 Corporate Park, Business District, City 10001',
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'housekeeping',
    title: 'Housekeeping Services',
    description:
      'Maintaining daily operational hygiene with trained professionals committed to discretion and thoroughness.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMJHKBjp-728RoPoqoPi8dgjUXyRohe50OevzepxoZq9VB7eKXESbzFs7hK5GnNubdI63_m2T9uTKZzB3aTWDirlmOyA0RNeKpoYFgUgj_OCUVrlXXMb4SAyg6wCs-5Uwt11lFRRp-0if4jlRgChsN2-TiH9m9fTOCESaKlxF7MQ8eQy0LlJWb05dCZWjO_43Oo6-idwgHxxOOHJaUo7LLAPNxAXD3lRGLi1Uj8hqFiYU0ogbv8g5n',
    icon: 'cleaning_services',
    features: [
      'General Upkeep & Maintenance',
      'Washroom Sanitization',
      'Dusting & Surface Cleaning',
      'Waste Management',
    ],
    detailedDescription:
      'Our dedicated housekeeping teams ensure that every corner of your commercial facility remains pristine throughout the business day. From continuous touchpoint disinfection to scheduled restocking and waste segregation, we maintain clean workspaces that foster productivity and well-being.',
    frequencies: ['Daily (Morning & Evening)', 'Full Shift Coverage', 'After-Hours Janitorial'],
    standards: ['Hospital-grade disinfectant protocols', 'Eco-friendly micro-fiber technology', 'Color-coded sanitation tools'],
  },
  {
    id: 'deep-cleaning',
    title: 'Cleaning Services',
    description:
      'Specialized, deep-cleaning interventions designed to revitalize surfaces and ensure deep hygiene.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7XuHoZ0vRqhgscM4VLhmeGGLj6ZMZvtOObEYFq4u_nHhIE3_rarjRoUKASqsKOqx6UOB4m9bMKGjCVmZcH0OcLkNFLrJzKonDFQSpuxXz0lqzw4Ar4a42ZzlHt1jRrCg3H8s4NdcQYIa4sSnk9asNeBcFWNzfa6flqxWMJqW_pUNa31nOL6rRxKUtHgoEuFq7_V_k66NcD4uRd6vCu0spZTWNlj5EvFZRsLlulywv05D-lrY_g4KV',
    icon: 'mop',
    features: [
      'Routine & Deep Cleaning',
      'Floor Care & Polishing',
      'Window & Glass Cleaning',
      'Carpet & Upholstery Care',
    ],
    detailedDescription:
      'Engineered for long-term surface preservation and deep microbiological cleanliness. We utilize industrial-grade single-disc scrubbers, HEPA extraction systems, and advanced crystallization compounds to restore stone, tile, timber, and carpeted floors to immaculate factory condition.',
    frequencies: ['Periodic Intensive Deep Clean', 'Quarterly Floor Restoration', 'Monthly Glass Detailing'],
    standards: ['Diamond-pad marble restoration', 'Hot water extraction sanitization', 'Zero-residue pH-neutral solutions'],
  },
];

export const WHO_WE_SERVE: ClientType[] = [
  {
    id: 'offices',
    name: 'Offices',
    icon: 'business',
    description: 'Corporate headquarters, tech workspaces, and law firms requiring discreet and consistent daily maintenance.',
    typicalServices: ['Desk sanitization', 'Meeting room turnarounds', 'Pantry & breakroom upkeep', 'Server room dry cleaning'],
  },
  {
    id: 'commercial',
    name: 'Commercial Buildings',
    icon: 'location_city',
    description: 'Multi-tenant commercial towers, business plazas, and enterprise complexes with high footfall common areas.',
    typicalServices: ['Lobby & atrium maintenance', 'Elevator & escalator care', 'Façade cleaning', 'Basement parking upkeep'],
  },
  {
    id: 'residential',
    name: 'Residential Communities',
    icon: 'apartment',
    description: 'Gated communities, luxury residential condominiums, and penthouse societies with strict quality expectations.',
    typicalServices: ['Clubhouse sanitization', 'Corridor & staircase sweeping', 'Waste chutes maintenance', 'Gym & pool area disinfection'],
  },
  {
    id: 'retail',
    name: 'Retail Spaces',
    icon: 'storefront',
    description: 'Shopping arcades, luxury boutiques, supermarkets, and showrooms where showroom-grade shine drives sales.',
    typicalServices: ['High-gloss floor buffing', 'Glass storefront washing', 'Fitting room hygiene', 'Restroom refresh rotations'],
  },
  {
    id: 'institutional',
    name: 'Institutional Facilities',
    icon: 'account_balance',
    description: 'Educational institutes, banks, government centers, and healthcare environments needing verified compliance.',
    typicalServices: ['Antimicrobial misting', 'Auditorium sanitization', 'High-touch surface sterilization', 'Air-vent dust mitigation'],
  },
  {
    id: 'custom',
    name: 'Other Custom Facilities',
    icon: 'add_home',
    description: 'Industrial warehousing, R&D labs, data centers, and bespoke architectural spaces with specialized checklists.',
    typicalServices: ['Electrostatic disinfection', 'Cleanroom protocol cleaning', 'Post-construction turnover', 'Heavy-duty degreasing'],
  },
];

export const WHY_CHOOSE_US: FeatureBenefit[] = [
  {
    id: 'teams',
    title: 'Trained & Supervised Teams',
    icon: 'group',
    description: 'Background-checked, uniform-attired professionals overseen by dedicated on-site facility leads.',
  },
  {
    id: 'checklists',
    title: 'Site-Specific Checklists',
    icon: 'fact_check',
    description: 'Custom digital SOPs and logbooks calibrated to your floor layout and daily operating cycles.',
  },
  {
    id: 'quality',
    title: 'Consistent Quality Standards',
    icon: 'star_rate',
    description: 'Multi-tier audits with surprise managerial inspections and quantitative cleanliness scoring.',
  },
  {
    id: 'hygiene',
    title: 'Safe & Hygienic Practices',
    icon: 'health_and_safety',
    description: 'Eco-certified detergents, zero caustic aerosols, and strict cross-contamination prevention protocols.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Site Assessment',
    description: 'We conduct a thorough evaluation of your facility to understand specific needs.',
    keyAction: 'On-site walk-through, square footage audit, and risk factor identification.',
  },
  {
    step: 2,
    title: 'Custom Service Plan',
    description: 'Developing a tailored cleaning and maintenance strategy based on the assessment.',
    keyAction: 'Formulating frequency schedules, staffing models, and budget-optimized SLA scopes.',
  },
  {
    step: 3,
    title: 'Trained Team Deployment',
    description: 'Assigning our skilled professionals equipped with the right tools and protocols.',
    keyAction: 'Immediate onboarding with site-specific briefing, safety gear, and industrial equipment.',
  },
  {
    step: 4,
    title: 'Ongoing Supervision & Quality Checks',
    description: 'Regular monitoring and inspections to ensure consistent high standards.',
    keyAction: 'Routine supervisor log audits, digital feedback loop, and SLA KPI reporting.',
  },
];

export const STATS = [
  { value: '500,000+', label: 'Sq. Ft. Managed Daily' },
  { value: '99.4%', label: 'Audit Compliance Score' },
  { value: '150+', label: 'Certified Janitors & Techs' },
  { value: '< 2 Hrs', label: 'Emergency Response SLA' },
];
