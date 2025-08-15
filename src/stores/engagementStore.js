import { create } from 'zustand'

const mockEngagements = [
  {
    id: '1',
    clientId: '1',
    expertId: '1',
    expertName: 'Dr. Sarah Chen',
    clientName: 'BioTech Innovations',
    scope: {
      title: 'Gene Therapy Marketing Campaign',
      description: 'Develop comprehensive marketing strategy for new gene therapy product launch'
    },
    price: 15000,
    currency: 'USD',
    sla: {
      responseTime: 24,
      deliveryTime: 30,
      revisionPolicy: '3 rounds included',
      penalties: 'Daily penalty for delays'
    },
    status: 'in-progress',
    progress: 65,
    milestones: [
      { title: 'Market Research', description: 'Complete competitive analysis', completed: true, completedAt: '2024-01-15' },
      { title: 'Brand Positioning', description: 'Define brand narrative and messaging', completed: true, completedAt: '2024-01-22' },
      { title: 'Campaign Strategy', description: 'Develop multi-channel campaign plan', completed: false },
      { title: 'Creative Assets', description: 'Design marketing materials', completed: false },
      { title: 'Launch Plan', description: 'Finalize go-to-market strategy', completed: false }
    ],
    startDate: '2024-01-10',
    endDate: '2024-02-10',
    deliverables: [
      {
        title: 'Market Analysis Report',
        description: 'Comprehensive competitive landscape analysis',
        status: 'delivered',
        file: { name: 'market-analysis.pdf', url: '#' }
      },
      {
        title: 'Brand Strategy Document',
        description: 'Brand positioning and messaging framework',
        status: 'delivered',
        file: { name: 'brand-strategy.pdf', url: '#' }
      },
      {
        title: 'Campaign Plan',
        description: 'Multi-channel marketing campaign strategy',
        status: 'in-progress'
      }
    ]
  },
  {
    id: '2',
    clientId: '1',
    expertId: '3',
    expertName: 'Dr. Emily Watson',
    clientName: 'BioTech Innovations',
    scope: {
      title: 'Regulatory Documentation Review',
      description: 'Review and optimize regulatory submission documents for FDA approval'
    },
    price: 8000,
    currency: 'USD',
    sla: {
      responseTime: 12,
      deliveryTime: 14,
      revisionPolicy: '2 rounds included',
      penalties: 'None for compliant work'
    },
    status: 'completed',
    progress: 100,
    milestones: [
      { title: 'Document Review', description: 'Initial review of submission docs', completed: true, completedAt: '2023-12-05' },
      { title: 'Compliance Check', description: 'Verify regulatory compliance', completed: true, completedAt: '2023-12-10' },
      { title: 'Recommendations', description: 'Provide improvement recommendations', completed: true, completedAt: '2023-12-15' },
      { title: 'Final Review', description: 'Final document review and approval', completed: true, completedAt: '2023-12-18' }
    ],
    startDate: '2023-12-01',
    endDate: '2023-12-20',
    deliverables: [
      {
        title: 'Regulatory Review Report',
        description: 'Comprehensive analysis of submission documents',
        status: 'delivered',
        file: { name: 'regulatory-review.pdf', url: '#' }
      },
      {
        title: 'Compliance Checklist',
        description: 'FDA compliance verification checklist',
        status: 'delivered',
        file: { name: 'compliance-checklist.pdf', url: '#' }
      }
    ]
  },
  {
    id: '3',
    clientId: '1',
    expertId: '4',
    expertName: 'David Kim',
    clientName: 'BioTech Innovations',
    scope: {
      title: 'Digital Lead Generation Campaign',
      description: 'Create and execute digital marketing campaign to generate qualified leads'
    },
    price: 12000,
    currency: 'USD',
    sla: {
      responseTime: 48,
      deliveryTime: 45,
      revisionPolicy: '3 rounds included',
      penalties: 'Performance-based adjustments'
    },
    status: 'open',
    progress: 0,
    milestones: [
      { title: 'Campaign Setup', description: 'Configure tracking and analytics', completed: false },
      { title: 'Content Creation', description: 'Develop campaign assets', completed: false },
      { title: 'Launch Phase', description: 'Deploy initial campaign', completed: false },
      { title: 'Optimization', description: 'Optimize based on performance', completed: false }
    ],
    startDate: '2024-02-01',
    endDate: '2024-03-15',
    deliverables: [
      {
        title: 'Campaign Strategy',
        description: 'Digital marketing campaign plan and setup',
        status: 'pending'
      },
      {
        title: 'Performance Report',
        description: 'Weekly performance analytics and optimization',
        status: 'pending'
      }
    ]
  }
]

export const useEngagementStore = create((set, get) => ({
  engagements: [],
  loading: false,
  error: null,

  loadEngagements: async () => {
    set({ loading: true, error: null })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      set({ engagements: mockEngagements, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  getEngagementById: (id) => {
    const { engagements } = get()
    return engagements.find(engagement => engagement.id === id)
  },

  createEngagement: async (engagementData) => {
    set({ loading: true, error: null })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newEngagement = {
        id: Math.random().toString(36).substr(2, 9),
        ...engagementData,
        status: 'open',
        progress: 0,
        createdAt: new Date().toISOString()
      }
      
      const { engagements } = get()
      set({ 
        engagements: [...engagements, newEngagement], 
        loading: false 
      })
      
      return newEngagement
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  }
}))