import { create } from 'zustand'

export const useAuthStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  signIn: async (email, password) => {
    set({ loading: true, error: null })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Demo users
      const demoUsers = {
        'client@biomatchx.com': {
          id: '1',
          email: 'client@biomatchx.com',
          role: 'client',
          company: 'BioTech Innovations',
          createdAt: new Date().toISOString(),
          preferences: {
            notifications: true,
            complianceLevel: 'strict'
          }
        },
        'expert@biomatchx.com': {
          id: '2',
          email: 'expert@biomatchx.com',
          role: 'expert',
          company: 'Senior Marketing Strategist',
          createdAt: new Date().toISOString(),
          preferences: {
            notifications: true,
            availability: 'full-time'
          }
        }
      }

      const user = demoUsers[email]
      if (user && password === 'demo123') {
        set({ user, loading: false })
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  signUp: async (userData) => {
    set({ loading: true, error: null })
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        email: userData.email,
        role: userData.role,
        company: userData.company,
        createdAt: new Date().toISOString(),
        preferences: {}
      }
      
      set({ user, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  signOut: () => {
    set({ user: null, error: null })
  },

  clearError: () => {
    set({ error: null })
  }
}))