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
    bio: 'Leads enterprise vision, MSME governance (UDYAM-JH20-0143778), and institutional client partnerships across Jharkhand and Bihar.',
    highlights: ['MSME Governance', 'Strategic Partnerships', 'Regional Growth'],
  },
  {
    id: 'leader-ceo',
    name: 'Ankit Kumar',
    designation: 'CEO',
    department: 'Executive Leadership',
    location: 'Ranchi & Patna',
    image: '/images/leader-ceo.jpg',
    category: 'executive',
    bio: 'Executive leadership & operational growth.',
    highlights: ['Leadership', 'Strategy', 'Expansion'],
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
    department: 'Management & Deployment',
    location: 'Bihar & Jharkhand',
    image: '/images/leader-dgm.jpg',
    category: 'operations',
    bio: 'Client coordination & workforce supervision.',
    highlights: ['Supervision', 'Deployment', 'Quality'],
  },
]
