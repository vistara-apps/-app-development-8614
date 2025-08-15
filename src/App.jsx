import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { ExpertsPage } from './pages/ExpertsPage'
import { EngagementsPage } from './pages/EngagementsPage'
import { DashboardPage } from './pages/DashboardPage'
import { AuthPage } from './pages/AuthPage'
import { useAuthStore } from './stores/authStore'

function App() {
  const { user } = useAuthStore()

  if (!user) {
    return <AuthPage />
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/engagements" element={<EngagementsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </AppShell>
  )
}

export default App