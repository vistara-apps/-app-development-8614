import { useState, useEffect } from 'react'
import { MatchWidget } from '../components/MatchWidget'
import { ExpertCard } from '../components/ExpertCard'
import { useExpertStore } from '../stores/expertStore'
import { useAuthStore } from '../stores/authStore'

export function ExpertsPage() {
  const { user } = useAuthStore()
  const { experts, loadExperts } = useExpertStore()
  const [selectedExpert, setSelectedExpert] = useState(null)
  const [showEngagementModal, setShowEngagementModal] = useState(false)

  useEffect(() => {
    loadExperts()
  }, [loadExperts])

  const handleExpertSelect = (expert) => {
    setSelectedExpert(expert)
    if (user?.role === 'client') {
      setShowEngagementModal(true)
    }
  }

  const handleCreateEngagement = (engagementData) => {
    console.log('Creating engagement:', engagementData)
    setShowEngagementModal(false)
    setSelectedExpert(null)
  }

  if (selectedExpert && !showEngagementModal) {
    return (
      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => setSelectedExpert(null)}
            className="mb-6 text-primary hover:text-primary-600"
          >
            ← Back to Experts
          </button>
          <ExpertCard expert={selectedExpert} variant="detailed" />
          
          {user?.role === 'client' && (
            <div className="mt-8 text-center">
              <button 
                onClick={() => setShowEngagementModal(true)}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Engagement
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-display text-gray-900 mb-4">
          {user?.role === 'client' ? 'Find Verified Experts' : 'Expert Directory'}
        </h1>
        <p className="text-xl text-gray-600">
          Browse our curated network of biotech marketing and sales professionals.
        </p>
      </div>

      <MatchWidget 
        experts={experts} 
        variant="grid"
        onExpertSelect={handleExpertSelect}
      />

      {/* Engagement Modal */}
      {showEngagementModal && selectedExpert && (
        <EngagementModal
          expert={selectedExpert}
          onClose={() => setShowEngagementModal(false)}
          onSubmit={handleCreateEngagement}
        />
      )}
    </div>
  )
}

function EngagementModal({ expert, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    scope: '',
    budget: '',
    timeline: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      expertId: expert.id,
      ...formData
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Start Engagement</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium">{expert.name}</h3>
            <p className="text-gray-600">{expert.title}</p>
            <p className="text-lg font-semibold mt-2">${expert.rateCard.hourly}/hr</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Scope
              </label>
              <select
                value={formData.scope}
                onChange={(e) => setFormData({...formData, scope: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select scope...</option>
                <option value="brand-messaging">Brand Messaging & Positioning</option>
                <option value="content-creation">Scientific Content Creation</option>
                <option value="website-design">Website Design & Development</option>
                <option value="sales-enablement">Sales Enablement</option>
                <option value="demand-generation">Demand Generation</option>
                <option value="compliance-review">Compliance Review</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget Range
              </label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select budget...</option>
                <option value="5000-10000">$5,000 - $10,000</option>
                <option value="10000-25000">$10,000 - $25,000</option>
                <option value="25000-50000">$25,000 - $50,000</option>
                <option value="50000+">$50,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timeline
              </label>
              <select
                value={formData.timeline}
                onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select timeline...</option>
                <option value="2-weeks">2 weeks</option>
                <option value="1-month">1 month</option>
                <option value="2-months">2 months</option>
                <option value="3-months">3+ months</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Describe your project requirements, goals, and any specific compliance considerations..."
                required
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 btn-primary"
              >
                Send Engagement Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}