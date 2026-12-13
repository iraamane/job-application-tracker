import { Link, useLocation } from 'react-router'
import ApplicationTable from './ApplicationTable'

function ApplicationOverviewPage() {
  const location = useLocation()
  const state = location.state
  const successMessage =
    typeof state === 'object' && state !== null && 'successMessage' in state
      && typeof state.successMessage === 'string'
      ? state.successMessage
      : null

  return (
    <main>
      <h1>Job Application Tracker</h1>
      {successMessage && <p className="alert alert-success" role="status">{successMessage}</p>}
      <p>
        <Link className="btn btn-primary" to="/applications/new">
          Add Application
        </Link>
      </p>
      <ApplicationTable />
    </main>
  )
}

export default ApplicationOverviewPage
