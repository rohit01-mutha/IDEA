import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AnalysisPage } from './pages/AnalysisPage'
import { ConflictsPage } from './pages/ConflictsPage'
import { FeedPage } from './pages/FeedPage'
import { CountryRelationsPage } from './pages/CountryRelationsPage'

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/feed" replace />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/countries" element={<CountryRelationsPage />} />
        <Route path="/conflicts" element={<ConflictsPage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="*" element={<Navigate to="/feed" replace />} />
      </Routes>
    </AppShell>
  )
}

