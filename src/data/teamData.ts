export type TeamCategory = 'all' | 'executive' | 'growth' | 'operations'

export interface TeamMember {
  id: string
  name: string
  designation: string
  department: string
  location: string
  image: string
  category: Exclude<TeamCategory, 'all'>
  bio: string
  fullBio?: string[]
  highlights: string[]
  quote?: string
  featured?: boolean
}

/**
 * Leadership roster for SHREE RaSo RATNA.
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'leader-md',
    name: 'Ravi Ranjan',
    designation: 'Founder',
    department: 'Founder & Vision',
    location: 'Ranchi HQ · Bihar & Jharkhand',
    image: '/images/leader-md.jpg',
    category: 'executive',
    featured: true,
    quote:
      'Dependable workforce operations begin with clear written commitments, verified people, and daily accountability.',
    bio: "Leads SHREE RaSo RATNA's strategy, business analysis, MSME governance (UDYAM-JH20-0143778), and institutional client partnerships across Jharkhand and Bihar.",
    highlights: ['Strategy & Analytics', 'IIM Ranchi (Pursuing)', 'MSME Governance'],
    fullBio: [
      "Ravi Ranjan is the Founder of Shree RaSo Ratna, a manpower solutions firm that provides organisations with reliable, compliant and skilled workforce services. As Founder, he leads the company's strategy, client partnerships and long-term growth.",
      'He is a graduate of the University of Delhi and is currently pursuing the Business Analysts programme at the Indian Institute of Management (IIM) Ranchi, reflecting his commitment to continuous learning.',
      'During his time at the University of Delhi, he served as Cultural President, an experience that shaped his early leadership, team-building and organisational skills. He went on to serve as National Treasurer of the Nalanda Social Charitable Trust, contributing to its governance, financial stewardship and community initiatives.',
      'A business analyst by profession, Ravi brings analytical rigour to business planning, process improvement and decision-making. He is also actively engaged in strategy formulation and policy-making, with an approach rooted in ground-level understanding and structured execution.',
      'He is also the Co-Founder of Ortho Remedy Artificial Limbs, an enterprise committed to restoring mobility and improving quality of life through artificial limbs and orthotic solutions.',
    ],
  },
  {
    id: 'leader-ceo',
    name: 'Ankit Kumar',
    designation: 'CEO',
    department: 'Executive Leadership',
    location: 'Ranchi & Patna',
    image: '/images/leader-ceo.jpg',
    category: 'executive',
    bio: 'Leads SHREE RaSo RATNA across workforce solutions, business administration, and operations.',
    highlights: ['Workforce Solutions', 'Administration', 'Operations'],
    fullBio: [
      'Ankit Kumar leads SHREE RaSo RATNA with a vision of building a dependable, professional, and growth-oriented organization focused on workforce solutions, business administration, and operational support services.',
      'With a diverse professional background spanning college administration, the pharmaceutical industry, and the social sector, he brings experience in organizational management, workforce coordination, operational discipline, and leadership. His professional experience includes one year in college administration in Bihar, one year in the pharmaceutical industry, and two years serving as a Secretary in a non-governmental organization (NGO), contributing to organizational administration, coordination, and social initiatives.',
      "He holds a Bachelor's degree from Aryabhatta Knowledge University, Bihar, and a Master's degree from Rajasthan University of Health Sciences, Rajasthan.",
      'As CEO, he is committed to strengthening client partnerships, developing efficient workforce solutions, maintaining professional standards, and creating meaningful employment opportunities. His leadership philosophy is built on integrity, accountability, teamwork, social responsibility, and sustainable growth.',
      'Under his leadership, SHREE RaSo RATNA aspires to become a trusted partner for businesses and institutions by delivering reliable manpower, administrative, and operational services.',
    ],
  },
  {
    id: 'leader-cfo',
    name: 'Rajiv Kumar Ranjan',
    designation: 'CFO & BDO',
    department: 'Finance & Business Development',
    location: 'Ranchi & Patna',
    image: '/images/leader-cfo.jpg',
    category: 'growth',
    bio: 'Financial governance & business growth.',
    highlights: ['Finance', 'Compliance', 'Client Growth'],
  },
  {
    id: 'leader-coo',
    name: 'Sonam Sinha',
    designation: 'COO',
    department: 'Operations',
    location: 'Patna & Ranchi Hubs',
    image: '/images/leader-coo.jpg',
    category: 'operations',
    bio: 'Day-to-day operations & site delivery.',
    highlights: ['Operations', 'Coordination', 'Delivery'],
  },
  {
    id: 'leader-dgm',
    name: 'Nityanand Kumar',
    designation: 'DGM',
    department: 'Technology, Management & Deployment',
    location: 'Bihar & Jharkhand',
    image: '/images/leader-dgm.jpg',
    category: 'operations',
    bio: 'Technology-enabled workforce deployment, systems workflow & client coordination.',
    highlights: ['Tech & Systems', 'Deployment', 'Supervision'],
    fullBio: [
      'Nityanand Kumar serves as Deputy General Manager (DGM) at SHREE RaSo RATNA, driving technology-enabled operations, client coordination, and structured workforce deployment across Bihar and Jharkhand.',
      'A recent postgraduate with strong expertise in technology, software systems, and digital workflow tools, he brings an analytical and systems-oriented approach to workforce management, operational tracking, and process transparency.',
      'In his role, he bridges field execution with modern technical efficiency—streamlining onboarding workflows, reporting channels, and site-level supervision so partner organisations receive consistent and accountable staffing support.',
      'Committed to continuous innovation, operational discipline, and quality assurance, he focuses on applying practical technology solutions to strengthen service reliability and support scalable growth across business and institutional partnerships.',
    ],
  },
]
