import { Star, MapPin, Clock, CheckCircle, ExternalLink } from 'lucide-react'
import { cn } from '../utils/cn'

export function ExpertCard({ expert, variant = 'compact', onClick }) {
  const isDetailed = variant === 'detailed'

  return (
    <div 
      className={cn(
        "card cursor-pointer hover:shadow-lg transition-shadow",
        isDetailed ? "space-y-6" : "space-y-4"
      )}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary font-semibold text-lg">
            {expert.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{expert.name}</h3>
          <p className="text-gray-600">{expert.title}</p>
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium">{expert.rating}</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{expert.location}</span>
            </div>
            {expert.complianceStatus === 'verified' && (
              <div className="flex items-center space-x-1 text-sm text-green-600">
                <CheckCircle className="w-4 h-4" />
                <span>Verified</span>
              </div>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold">${expert.rateCard.hourly}/hr</div>
          <div className="flex items-center space-x-1 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{expert.availability}</span>
          </div>
        </div>
      </div>

      {/* Domains */}
      <div>
        <div className="flex flex-wrap gap-2">
          {expert.domains.slice(0, isDetailed ? expert.domains.length : 3).map((domain) => (
            <span
              key={domain}
              className="px-3 py-1 bg-primary-50 text-primary text-sm rounded-full"
            >
              {domain}
            </span>
          ))}
          {!isDetailed && expert.domains.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              +{expert.domains.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Bio */}
      <p className="text-gray-600 text-sm">
        {isDetailed ? expert.bio : expert.bio.slice(0, 120) + '...'}
      </p>

      {/* Certifications (detailed view only) */}
      {isDetailed && expert.certifications.length > 0 && (
        <div>
          <h4 className="font-medium mb-2">Certifications</h4>
          <div className="space-y-1">
            {expert.certifications.map((cert, index) => (
              <div key={index} className="text-sm text-gray-600">
                • {cert}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Portfolio Links (detailed view only) */}
      {isDetailed && expert.portfolioLinks.length > 0 && (
        <div>
          <h4 className="font-medium mb-2">Portfolio</h4>
          <div className="space-y-2">
            {expert.portfolioLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-primary hover:text-primary-600 text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{link.title}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Vetting Score */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm text-gray-500">Vetting Score</span>
          <div className="flex items-center space-x-2">
            <div className="w-16 h-2 bg-gray-200 rounded-full">
              <div 
                className="h-2 bg-green-500 rounded-full"
                style={{ width: `${expert.vettingScore}%` }}
              />
            </div>
            <span className="text-sm font-medium">{expert.vettingScore}%</span>
          </div>
        </div>
        {!isDetailed && (
          <button className="text-primary text-sm font-medium hover:text-primary-600">
            View Details →
          </button>
        )}
      </div>
    </div>
  )
}