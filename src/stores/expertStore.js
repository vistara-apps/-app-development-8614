import { create } from 'zustand'

const mockExperts = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    title: 'Biotech Marketing Strategist',
    email: 'sarah.chen@email.com',
    location: 'San Francisco, CA',
    bio: 'Former scientist turned marketing expert with 8+ years in biotech. Specialized in translating complex scientific concepts into compelling marketing narratives for life sciences companies.',
    domains: ['Gene Therapy', 'Immunology', 'Oncology', 'Clinical Trials'],
    certifications: [
      'PhD in Molecular Biology - Stanford',
      'Digital Marketing Certificate - Google',
      'Compliance in Life Sciences - FDA',
      'Scientific Writing Certificate'
    ],
    vettingScore: 95,
    complianceStatus: 'verified',
    availability: 'Available',
    rating: 4.9,
    rateCard: {
      hourly: 150,
      project: 5000,
      retainer: 12000
    },
    portfolioLinks: [
      { title: 'Gene Therapy Campaign Case Study', url: '#' },
      { title: 'Oncology Product Launch', url: '#' },
      { title: 'Clinical Trial Recruitment Strategy', url: '#' }
    ]
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    title: 'Life Sciences Sales Director',
    email: 'michael.rodriguez@email.com',
    location: 'Boston, MA',
    bio: 'Sales leadership expert with 12+ years building revenue teams for biotech startups. Deep understanding of regulatory environments and scientific selling methodologies.',
    domains: ['Sales Enablement', 'Medical Devices', 'Pharmaceuticals', 'B2B Sales'],
    certifications: [
      'MBA - Harvard Business School',
      'Medical Device Sales Certification',
      'Salesforce Certified Administrator',
      'SPIN Selling Methodology'
    ],
    vettingScore: 92,
    complianceStatus: 'verified',
    availability: 'Limited',
    rating: 4.8,
    rateCard: {
      hourly: 175,
      project: 8000,
      retainer: 15000
    },
    portfolioLinks: [
      { title: 'Medical Device Go-to-Market Strategy', url: '#' },
      { title: 'Pharma Sales Team Training Program', url: '#' }
    ]
  },
  {
    id: '3',
    name: 'Dr. Emily Watson',
    title: 'Scientific Content Specialist',
    email: 'emily.watson@email.com',
    location: 'Research Triangle, NC',
    bio: 'PhD scientist with expertise in creating compliant scientific content. Specializes in medical writing, regulatory documentation, and scientific storytelling for biotech audiences.',
    domains: ['Medical Writing', 'Regulatory Affairs', 'Scientific Communications', 'Content Strategy'],
    certifications: [
      'PhD in Biochemistry - Duke University',
      'Medical Writing Certification - AMWA',
      'Regulatory Affairs Certification - RAPS',
      'Content Marketing Institute Certificate'
    ],
    vettingScore: 97,
    complianceStatus: 'verified',
    availability: 'Available',
    rating: 4.9,
    rateCard: {
      hourly: 125,
      project: 4000,
      retainer: 10000
    },
    portfolioLinks: [
      { title: 'FDA Submission Documentation', url: '#' },
      { title: 'Scientific White Paper Series', url: '#' },
      { title: 'Medical Conference Presentation', url: '#' }
    ]
  },
  {
    id: '4',
    name: 'David Kim',
    title: 'Digital Marketing Manager',
    email: 'david.kim@email.com',
    location: 'San Diego, CA',
    bio: 'Digital marketing specialist focused on life sciences with expertise in compliant digital campaigns, lead generation, and scientific audience engagement.',
    domains: ['Digital Marketing', 'Lead Generation', 'SEO/SEM', 'Marketing Automation'],
    certifications: [
      'MS in Marketing - UCSD',
      'Google Ads Certified',
      'HubSpot Certified',
      'Life Sciences Digital Marketing Certificate'
    ],
    vettingScore: 88,
    complianceStatus: 'verified',
    availability: 'Available',
    rating: 4.7,
    rateCard: {
      hourly: 100,
      project: 3500,
      retainer: 8000
    },
    portfolioLinks: [
      { title: 'Biotech Lead Generation Campaign', url: '#' },
      { title: 'Scientific SEO Strategy', url: '#' }
    ]
  },
  {
    id: '5',
    name: 'Dr. Lisa Park',
    title: 'Brand Strategy Consultant',
    email: 'lisa.park@email.com',
    location: 'Seattle, WA',
    bio: 'Brand strategist with deep biotech industry knowledge. Helps life sciences companies develop compelling brand narratives that resonate with scientific and investor audiences.',
    domains: ['Brand Strategy', 'Positioning', 'Investor Relations', 'Corporate Communications'],
    certifications: [
      'PhD in Biology - University of Washington',
      'Brand Strategy Certificate - Northwestern Kellogg',
      'Investor Relations Certificate',
      'Corporate Communications Diploma'
    ],
    vettingScore: 94,
    complianceStatus: 'verified',
    availability: 'Limited',
    rating: 4.8,
    rateCard: {
      hourly: 200,
      project: 10000,
      retainer: 20000
    },
    portfolioLinks: [
      { title: 'Biotech IPO Brand Strategy', url: '#' },
      { title: 'Corporate Rebranding Case Study', url: '#' },
      { title: 'Investor Presentation Series', url: '#' }
    ]
  }
]

export const useExpertStore = create((set, get) => ({
  experts: [],
  loading: false,
  error: null,

  loadExperts: async () => {
    set({ loading: true, error: null })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      set({ experts: mockExperts, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  getExpertById: (id) => {
    const { experts } = get()
    return experts.find(expert => expert.id === id)
  }
}))