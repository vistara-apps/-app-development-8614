import { useState, useEffect } from 'react'
import { Plus, Filter } from 'lucide-react'
import { EngagementCard } from '../components/EngagementCard'
import { useEngagementStore } from '../stores/engagementStore'
import { useAuthStore } from '../stores/authStore'

export function EngagementsPage() {
  const { user } = useAuthStore()
  const { engagements, loadEngagements } = useEngagementStore()
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedEngagement, setSelectedEngagement] = useState(null)

  useEffect(() => {
    loadEngagements()
  }, [loadEngagements])

  const filteredEngagements = engagements.filter(engagement => {
    if (statusFilter === 'all') return true
    return engagement.status === statusFilter
  })

  const handleEngagementClick = (engagement) => {
    setSelectedEngagement(engagement)
  }

  if (selectedEngagement) {
    return (
      <EngagementDetail 
        engagement={selectedEngagement}
        onBack={() => setSelectedEngagement(null)}
      />
    )
  }

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display text-gray-900 mb-4">
            {user?.role === 'client' ? 'Your Engagements' : 'Your Projects'}
          </h1>
          <p className="text-xl text-gray-600">
            Manage your ongoing and completed projects.
          </p>
        </div>
        
        {user?.role === 'client' && (
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>New Engagement</span>
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-8 max-w-md">
        {['all', 'open', 'in-progress', 'completed'].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              statusFilter === status
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {status === 'all' ? 'All' : status.split('-').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')}
          </button>
        ))}
      </div>

      {/* Engagements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEngagements.map((engagement) => (
          <EngagementCard
            key={engagement.id}
            engagement={engagement}
            variant={engagement.status}
            onClick={() => handleEngagementClick(engagement)}
          />
        ))}
      </div>

      {filteredEngagements.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {statusFilter === 'all' 
              ? 'No engagements found.' 
              : `No ${statusFilter.replace('-', ' ')} engagements.`
            }
          </p>
          {user?.role === 'client' && (
            <button className="btn-primary mt-4">
              Create Your First Engagement
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function EngagementDetail({ engagement, onBack }) {
  return (
    <div className="container py-8">
      <button 
        onClick={onBack}
        className="mb-6 text-primary hover:text-primary-600"
      >
        ← Back to Engagements
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="card mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-display text-gray-900 mb-2">
                {engagement.scope.title}
              </h1>
              <p className="text-gray-600">{engagement.scope.description}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">${engagement.price.toLocaleString()}</div>
              <div className="text-gray-600">Total Budget</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Expert</h3>
              <p>{engagement.expertName}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Timeline</h3>
              <p>{engagement.sla.deliveryTime} days</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Status</h3>
              <p className="capitalize">{engagement.status.replace('-', ' ')}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">SLA Response</h3>
              <p>{engagement.sla.responseTime} hours</p>
            </div>
          </div>

          {engagement.status === 'in-progress' && (
            <div className="mb-8">
              <h3 className="font-semibold mb-4">Progress</h3>
              <div className="w-full h-3 bg-gray-200 rounded-full mb-2">
                <div 
                  className="h-3 bg-primary rounded-full transition-all"
                  style={{ width: `${engagement.progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">{engagement.progress}% Complete</p>
            </div>
          )}

          <div>
            <h3 className="font-semibold mb-4">Milestones</h3>
            <div className="space-y-3">
              {engagement.milestones.map((milestone, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${
                    milestone.completed ? 'bg-green-500' : 'bg-gray-300'
                  }`} />
                  <div className="flex-1">
                    <div className={`font-medium ${
                      milestone.completed ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {milestone.title}
                    </div>
                    <div className="text-sm text-gray-500">{milestone.description}</div>
                  </div>
                  {milestone.completedAt && (
                    <div className="text-sm text-gray-500">
                      Completed {new Date(milestone.completedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deliverables */}
        <div className="card">
          <h3 className="font-semibold text-xl mb-4">Deliverables</h3>
          <div className="space-y-4">
            {engagement.deliverables.map((deliverable, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{deliverable.title}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    deliverable.status === 'delivered' 
                      ? 'bg-green-100 text-green-800'
                      : deliverable.status === 'in-progress'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {deliverable.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{deliverable.description}</p>
                {deliverable.file && (
                  <a 
                    href={deliverable.file.url}
                    className="text-primary hover:text-primary-600 text-sm mt-2 inline-block"
                  >
                    Download {deliverable.file.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}