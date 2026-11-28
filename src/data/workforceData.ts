export interface WorkforceSolution {
  id: string
  icon: string
  badge: string
  title: string
  summary: string
  highlights: string[]
}

export interface OnGroundService {
  id: string
  title: string
  category: string
  img: string
  lead: string
  details: string[]
  roles: string[]
}

export interface DeliveryStage {
  step: string
  icon: string
  title: string
  desc: string
}

export const workforceSolutions: WorkforceSolution[] = [
  {
    id: 'contingent',
    icon: 'lucide:users-round',
    badge: 'Flexible Staffing',
    title: 'Contingent & Temporary Staffing',
    summary:
      'Agile short-term, seasonal, and contract workforce deployments to manage peak workloads, shift gaps, and urgent project demands.',
    highlights: [
      'Day, night & 24/7 rotational shift coverage',
      'Rapid ramp-up for festive or project peaks',
      'Contract-to-hire flexibility based on performance',
    ],
  },
  {
    id: 'permanent',
    icon: 'lucide:user-plus',
    badge: 'Direct Hiring',
    title: 'Permanent & Direct Recruitment',
    summary:
      'Structured sourcing, screening, and placement for long-term operational, facility, administrative, and supervisory roles.',
    highlights: [
      'Site-specific role & skill profiling',
      'Pre-screened local candidate shortlists',
      'Identity, address & reference verification',
    ],
  },
  {
    id: 'rpo',
    icon: 'lucide:clipboard-list',
    badge: 'Hiring Desk',
    title: 'End-to-End Recruitment Support',
    summary:
      'Scalable hiring coordination from candidate mobilization and assessment to onboarding for new facilities, wings, or branches.',
    highlights: [
      'Multi-role bulk hiring mobilization',
      'Structured aptitude & job-readiness checks',
      'Single-point hiring pipeline reporting',
    ],
  },
  {
    id: 'msp',
    icon: 'lucide:shield-check',
    badge: 'On-Site Oversight',
    title: 'Managed Workforce Coordination',
    summary:
      'Day-to-day attendance governance, roster continuity, and standby relief coordination managed through one dedicated SPOC.',
    highlights: [
      'Daily muster roll & biometric follow-ups',
      'Prompt standby replacement for absenteeism',
      'Direct coordinator communication via phone/WhatsApp',
    ],
  },
  {
    id: 'outsourcing',
    icon: 'lucide:layers',
    badge: 'Outcome Support',
    title: 'Operational & Facility Outsourcing',
    summary:
      'Dedicated workforce squads executing housekeeping, non-clinical hospital care, office support, and warehouse operations.',
    highlights: [
      'SOP-aligned daily task execution',
      'Subcontracting support for FM partners',
      'Clear written scope & service benchmarks',
    ],
  },
  {
    id: 'compliance',
    icon: 'lucide:file-check-2',
    badge: 'Governance',
    title: 'Onboarding, Safety & Compliance Support',
    summary:
      'Pre-deployment workplace briefings, PPE orientation, and transparent billing aligned with agreed statutory & labor obligations.',
    highlights: [
      'Workplace etiquette & PPE safety briefings',
      'Muster-verified transparent invoicing',
      'PF, ESIC & GST clarity per agreed contract',
    ],
  },
]

export const onGroundServices: OnGroundService[] = [
  {
    id: '01',
    title: 'Housekeeping & Sanitation Support',
    category: 'Commercial & Healthcare Facilities',
    img: '/images/service-housekeeping.jpg',
    lead: 'Maintaining clean, safe, and welcoming working environments for corporate workplaces, hospitals, and commercial establishments.',
    details: [
      'Daily scheduled cleaning and surface sanitisation for corporate offices, banks, and commercial premises.',
      'Hospital infection-control sanitisation, OPD waiting area cleaning, and ward housekeeping support.',
      'Common area maintenance including lobbies, corridors, glass partitions, and cafeteria areas.',
      'Restroom hygiene maintenance with continuous inspection and supply replenishment.',
      'Trained in the use of commercial cleaning equipment, safe chemical dilution, and protective gear.',
    ],
    roles: ['Floor Cleaners', 'Sanitation Stewards', 'Waste Handlers', 'Facility Helpers'],
  },
  {
    id: '02',
    title: 'Non-Clinical Hospital Support',
    category: 'Healthcare & Nursing Homes',
    img: '/images/sector-healthcare.jpg',
    lead: 'Dedicated non-clinical attendants providing essential ward assistance, patient mobility support, and hospital operational coordination.',
    details: [
      'Ward support attendants assisting nursing staff with routine non-medical patient needs.',
      'Safe patient transfer and escort support across OPD, triage, diagnostics, and wards.',
      'Stretcher, wheelchair, and emergency triage transfer handling with care and respect.',
      'Dietary meal tray distribution and pantry delivery to inpatient rooms.',
      'Linen collection, fresh bedsheet changing assistance, and utility disposal.',
    ],
    roles: ['Ward Attendants', 'Patient Escorts', 'Pantry Staff', 'Stretcher Handlers'],
  },
  {
    id: '03',
    title: 'Corporate Office & Administrative Support',
    category: 'IT/ITES & Corporate Workplaces',
    img: '/images/sector-office.jpg',
    lead: 'Punctual and courteous support personnel keeping corporate headquarters, branches, and institutions running smoothly.',
    details: [
      'Pantry and cafeteria assistants managing executive refreshments, tea/coffee service, and pantry hygiene.',
      'Office assistants managing internal mail, documents, file movement, and courier dispatch.',
      'Meeting room and conference setup including stationery stocking and refreshment prep.',
      'Photocopying, basic scanning, shredding, and record archiving assistance.',
      'Well-groomed, courteous staff trained in professional office etiquette and confidentiality.',
    ],
    roles: ['Office Boys', 'Pantry Stewards', 'Document Runners', 'Front Desk Aides'],
  },
  {
    id: '04',
    title: 'Warehouse, Packing & Logistics Helpers',
    category: 'E-commerce, Retail & FMCG',
    img: '/images/sector-warehouse.jpg',
    lead: 'Energetic, shift-ready workforce powering fast-paced supply chain, sorting, packing, and distribution operations.',
    details: [
      'Inbound and outbound loading and unloading of transport trucks and shipping containers.',
      'Pick, pack, and label operations for retail stores and fast-growing e-commerce fulfillment hubs.',
      'Barcode scanning, inventory stacking, bin allocation, and pallet movement support.',
      'Dispatch staging and last-mile vehicle loading for scheduled deliveries.',
      'Flexible deployment scaling up rapidly during festive or seasonal peak sales demand.',
    ],
    roles: ['Loading Helpers', 'Pick & Pack Staff', 'Sorter Aides', 'Inventory Helpers'],
  },
  {
    id: '05',
    title: 'General Helpers & Manufacturing Site Support',
    category: 'Industrial Plants & Construction',
    img: '/images/sector-manufacturing.jpg',
    lead: 'Reliable helpers adhering strictly to safety regulations, PPE protocols, and plant-floor operational schedules.',
    details: [
      'Shop-floor assistance for machine operators, material feeding, and part staging.',
      'Finished goods packaging, strapping, boxing, and dispatch preparation.',
      'General industrial housekeeping, chip/scrap clearance, and spill cleanup.',
      'Civil construction site helper tasks: brick movement, mortar assistance, and cleanup.',
      'Strict adherence to industrial PPE (helmets, safety shoes, hi-vis jackets, and masks).',
    ],
    roles: ['Plant Helpers', 'Machine Aides', 'Material Handlers', 'Site Cleanup Crew'],
  },
  {
    id: '06',
    title: 'Skilled Trades, Supervision & FM Subcontracting',
    category: 'Facility Management & Multi-Site Ops',
    img: '/images/hero-team.jpg',
    lead: 'Semi-skilled utility staff, site supervisors, and dependable local subcontracting squads tailored for enterprise and FM partners.',
    details: [
      'Local workforce subcontracting for national & regional Facility Management (FM) service providers.',
      'Multi-utility maintenance helpers supporting plumbing, electrical, and building upkeep teams.',
      'Shift supervisors and floor coordinators ensuring roster adherence and task checklists.',
      'Campus, event, and examination invigilation support staffing with background verification.',
      'Standby relief pool to protect client service-level agreements (SLAs) across Bihar & Jharkhand.',
    ],
    roles: ['Shift Supervisors', 'Utility Technicians', 'FM Subcontract Squads', 'Campus Support'],
  },
]

export const deliveryStages: DeliveryStage[] = [
  {
    step: '01',
    icon: 'lucide:message-square-text',
    title: 'Workforce Consultation & Role Profiling',
    desc: 'We review exact role requirements, headcount, shift patterns (day/night/rotational), workplace environment, and deployment timelines before confirming scope.',
  },
  {
    step: '02',
    icon: 'lucide:search-check',
    title: 'Targeted Sourcing & Skill Screening',
    desc: 'Our local recruitment network across Ranchi and Patna mobilizes suitable candidates, assessing physical fitness, job readiness, communication, and prior experience.',
  },
  {
    step: '03',
    icon: 'lucide:badge-check',
    title: 'Verification, Orientation & Onboarding',
    desc: 'Identity and address documents are checked, written commercial & compliance terms are finalized, and staff receive Day-1 etiquette, hygiene, and PPE safety briefings.',
  },
  {
    step: '04',
    icon: 'lucide:activity',
    title: 'Managed Deployment & Ongoing Governance',
    desc: 'Our single-point coordinator tracks daily attendance and muster rolls, arranges swift standby replacements, and coordinates billing strictly on verified attendance.',
  },
]

export const serviceOptionsList = [
  'Contingent / Temporary Staffing',
  'Permanent / Direct Recruitment',
  'Managed Workforce Coordination',
  'Housekeeping & Sanitation',
  'Non-Clinical Hospital Support',
  'Office & Administrative Support',
  'Warehouse, Packing & Logistics',
  'General Helpers & Manufacturing Support',
  'Skilled Trades & FM Subcontracting',
  'Other Workforce Requirement',
]
