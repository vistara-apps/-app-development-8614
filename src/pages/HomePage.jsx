import { useState } from 'react'
import { Search, Target, Shield, Zap, Users, Award, TrendingUp } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'

export function HomePage() {
  const { user } = useAuthStore()
  const [searchTerm, setSearchTerm] = useState('')

  const features = [
    {
      icon: Shield,
      title: 'Scientist-Savvy Vetting',
      description: 'Verified pool of marketing pros with biotech domain knowledge and compliance checks.',
    },
    {
      icon: Zap,
      title: 'Efficient Matching',
      description: 'Automated, criteria-based matching with SLA-backed delivery and predictable outcomes.',
    },
    {
      icon: Target,
      title: 'Science-Driven Content',
      description: 'Brand messaging and scientific storytelling tailored to biotech audiences.',
    },
    {
      icon: TrendingUp,
      title: 'Sales Enablement',
      description: 'Compliant outreach, webinars, and pipeline-building services for life sciences.',
    },
  ]

  const stats = [
    { label: 'Verified Experts', value: '250+', icon: Users },
    { label: 'Successful Engagements', value: '1,200+', icon: Award },
    { label: 'Average Rating', value: '4.9/5', icon: Target },
    { label: 'Compliance Rate', value: '99.8%', icon: Shield },
  ]

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary-50 to-accent-50">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-display text-gray-900 mb-6">
              Credible, compliant biotech marketing connections—
              <span className="text-primary">fast</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with verified, scientist-savvy marketing and sales experts. 
              We handle vetting, onboarding, pricing, and governance to ensure credible, compliant results.
            </p>
            
            {user?.role === 'client' ? (
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search for marketing experts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button className="absolute right-2 top-2 btn-primary px-6 py-2">
                    Search
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary text-lg px-8 py-4">
                  Update Your Profile
                </button>
                <button className="btn-secondary text-lg px-8 py-4">
                  View Opportunities
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-surface">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display text-gray-900 mb-4">
              Why Choose BioMatchX?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges of biotech marketing and provide solutions 
              that ensure credibility, compliance, and results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="text-center text-white">
            <h2 className="text-3xl font-display mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of biotech companies and experts already using BioMatchX.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-4 rounded-md font-medium hover:bg-gray-50 transition-colors">
                {user?.role === 'client' ? 'Find Experts' : 'Browse Opportunities'}
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-md font-medium hover:bg-white hover:text-primary transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}