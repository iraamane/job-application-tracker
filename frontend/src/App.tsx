import ApplicationTable from './application/ApplicationTable'
import { Route, Routes } from 'react-router'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main>
            <h1>Job Application Tracker</h1>
            <ApplicationTable />
          </main>
        }
      />
    </Routes>
  )
}

export default App
