import { useState } from 'react'
import { Grid, List, Filter, Search } from 'lucide-react'
import { ExpertCard } from './ExpertCard'
import { cn } from '../utils/cn'

export function MatchWidget({ experts, variant = 'grid', onExpertSelect }) {
  const [view, setView] = useState(variant)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDomains, setSelectedDomains] = useState([])

  const allDomains = [...new Set(experts.flatMap(expert => expert.domains))]

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.bio.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDomains = selectedDomains.length === 0 || 
                          selectedDomains.some(domain => expert.domains.includes(domain))
    return matchesSearch && matchesDomains
  })

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search experts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex items-center space-x-4">
          {/* Domain Filter */}
          <div className="relative">
            <select
              multiple
              value={selectedDomains}
              onChange={(e) => setSelectedDomains(Array.from(e.target.selectedOptions, option => option.value))}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Domains</option>
              {allDomains.map(domain => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-1 bg-gray-100 rounded-md p-1">
            <button
              onClick={() => setView('grid')}
              className={cn(
                "p-2 rounded",
                view === 'grid' ? "bg-white shadow-sm" : "hover:bg-gray-200"
              )}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn(
                "p-2 rounded",
                view === 'list' ? "bg-white shadow-sm" : "hover:bg-gray-200"
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className={cn(
        view === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-4"
      )}>
        {filteredExperts.map((expert) => (
          <ExpertCard
            key={expert.id}
            expert={expert}
            variant={view === 'list' ? 'detailed' : 'compact'}
            onClick={() => onExpertSelect?.(expert)}
          />
        ))}
      </div>

      {filteredExperts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No experts found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}