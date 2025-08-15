import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Users, DollarSign, Clock, CheckCircle } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { useEngagementStore } from '../stores/engagementStore'

export function DashboardPage() {
  const { user } = useAuthStore()
  const { engagements } = useEngagementStore()

  const stats = user?.role === 'client' ? [
    {
      label: 'Active Engagements',
      value: engagements.filter(e => e.status === 'in-progress').length,
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Completed Projects',
      value: engagements.filter(e => e.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Total Spend',
      value: `$${engagements.reduce((sum, e) => sum + e.price, 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      label: 'Avg. Rating Given',
      value: '4.8',
      icon: TrendingUp,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    }
  ] : [
    {
      label: 'Active Projects',
      value: engagements.filter(e => e.status === 'in-progress').length,
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Completed Projects',
      value: engagements.filter(e => e.status === 'completed').length,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      label: 'Total Earnings',
      value: `$${engagements.reduce((sum, e) => sum + e.price, 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      label: 'Client Rating',
      value: '4.9',
      icon: TrendingUp,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    }
  ]

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-display text-gray-900 mb-4">
          {user?.role === 'client' ? 'Client Dashboard' : 'Expert Dashboard'}
        </h1>
        <p className="text-xl text-gray-600">
          Track your performance and manage your activities.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className={`card ${stat.bg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {engagements.slice(0, 5).map((engagement, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 border border-gray-100 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <div className="flex-1">
                  <p className="font-medium text-sm">{engagement.scope.title}</p>
                  <p className="text-gray-600 text-xs">
                    {user?.role === 'client' ? `with ${engagement.expertName}` : `for ${engagement.clientName}`}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  engagement.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : engagement.status === 'in-progress'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {engagement.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Chart Placeholder */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-6">Performance Overview</h2>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Chart visualization would go here</p>
              <p className="text-sm text-gray-400">Integration with charting library needed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user?.role === 'client' ? (
            <>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Find New Expert</h3>
                <p className="text-gray-600 text-sm">Browse verified marketing professionals</p>
              </button>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Create Project Brief</h3>
                <p className="text-gray-600 text-sm">Start a new engagement</p>
              </button>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Review Deliverables</h3>
                <p className="text-gray-600 text-sm">Check completed work</p>
              </button>
            </>
          ) : (
            <>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Update Profile</h3>
                <p className="text-gray-600 text-sm">Keep your expertise current</p>
              </button>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Browse Opportunities</h3>
                <p className="text-gray-600 text-sm">Find new client projects</p>
              </button>
              <button className="card text-left hover:shadow-lg transition-shadow">
                <h3 className="font-medium mb-2">Submit Deliverable</h3>
                <p className="text-gray-600 text-sm">Upload completed work</p>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}