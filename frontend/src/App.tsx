import { Navigate, Route, Routes } from 'react-router'
import ApplicationCreatePage from './application/ApplicationCreatePage'
import ApplicationDetailsPage from './application/ApplicationDetailsPage'
import ApplicationEditPage from './application/ApplicationEditPage'
import ApplicationOverviewPage from './application/ApplicationOverviewPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ApplicationOverviewPage />} />
      <Route path="/applications/new" element={<ApplicationCreatePage />} />
      <Route path="/applications/:id" element={<ApplicationDetailsPage />} />
      <Route path="/applications/:id/edit" element={<ApplicationEditPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
