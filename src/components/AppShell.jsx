import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Users, Briefcase, BarChart3, Home, LogOut } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import { cn } from '../utils/cn'

export function AppShell({ children, variant = 'default' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const { user, signOut } = useAuthStore()

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Experts', href: '/experts', icon: Users },
    { name: 'Engagements', href: '/engagements', icon: Briefcase },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  ]

  const isActive = (href) => location.pathname === href

  return (
    <div className={cn(
      "min-h-screen",
      variant === 'glass' && "glass"
    )}>
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-200">
        <div className="container mx-auto">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-xl font-display text-primary">
                BioMatchX
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={cn(
                      "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "text-primary bg-primary-50"
                        : "text-gray-600 hover:text-primary hover:bg-gray-50"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user?.role === 'client' ? 'Client' : 'Expert'}: {user?.email}
              </span>
              <button
                onClick={signOut}
                className="flex items-center space-x-2 text-sm text-gray-600 hover:text-primary"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-primary"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-surface border-t border-gray-200">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium",
                      isActive(item.href)
                        ? "text-primary bg-primary-50"
                        : "text-gray-600 hover:text-primary hover:bg-gray-50"
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}