import { Calendar, Clock, DollarSign, User, CheckCircle, AlertCircle, Circle } from 'lucide-react'
import { format } from 'date-fns'
import { cn } from '../utils/cn'

const statusConfig = {
  'open': {
    label: 'Open',
    icon: Circle,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Clock,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  'completed': {
    label: 'Completed',
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  'overdue': {
    label: 'Overdue',
    icon: AlertCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
  }
}

export function EngagementCard({ engagement, variant = 'open', onClick }) {
  const status = statusConfig[engagement.status] || statusConfig.open
  const StatusIcon = status.icon

  return (
    <div 
      className={cn(
        "card cursor-pointer hover:shadow-lg transition-shadow",
        status.bg
      )}
      onClick={onClick}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{engagement.scope.title}</h3>
            <p className="text-gray-600 text-sm">{engagement.scope.description}</p>
          </div>
          <div className={cn("flex items-center space-x-1 px-3 py-1 rounded-full", status.bg)}>
            <StatusIcon className={cn("w-4 h-4", status.color)} />
            <span className={cn("text-sm font-medium", status.color)}>
              {status.label}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="w-4 h-4" />
            <span>{engagement.expertName}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <DollarSign className="w-4 h-4" />
            <span>${engagement.price.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(engagement.startDate), 'MMM dd, yyyy')}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{engagement.sla.deliveryTime} days</span>
          </div>
        </div>

        {/* Progress */}
        {engagement.status === 'in-progress' && (
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium">{engagement.progress}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full">
              <div 
                className="h-2 bg-primary rounded-full transition-all"
                style={{ width: `${engagement.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Milestones */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Milestones</h4>
          <div className="space-y-1">
            {engagement.milestones.slice(0, 3).map((milestone, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  milestone.completed ? "bg-green-500" : "bg-gray-300"
                )} />
                <span className={milestone.completed ? "text-gray-900" : "text-gray-500"}>
                  {milestone.title}
                </span>
              </div>
            ))}
            {engagement.milestones.length > 3 && (
              <div className="text-sm text-gray-500">
                +{engagement.milestones.length - 3} more milestones
              </div>
            )}
          </div>
        </div>

        {/* SLA Info */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">SLA Response Time</span>
            <span className="font-medium">{engagement.sla.responseTime}h</span>
          </div>
        </div>
      </div>
    </div>
  )
}