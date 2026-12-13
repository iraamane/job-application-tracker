import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { normalizeApiError } from '../api/apiError'
import { getApplication } from './applicationApi'
import type { Application } from './applicationDto'

function ApplicationDetailsPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const location = useLocation()
  const [application, setApplication] = useState<Application | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const state = location.state
  const successMessage =
    typeof state === 'object' && state !== null && 'successMessage' in state
      && typeof state.successMessage === 'string'
      ? state.successMessage
      : null

  useEffect(() => {
    let active = true

    const fetchApplication = async () => {
      if (!Number.isInteger(id) || id <= 0) {
        setError('Application not found.')
        setLoading(false)
        return
      }

      setLoading(true)
      try {
        const result = await getApplication(id)
        if (active) {
          setApplication(result)
          setError(null)
        }
      } catch (caught: unknown) {
        if (active) {
          setError(normalizeApiError(caught).message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void fetchApplication()
    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return <main><h1>Application Details</h1><p role="status">Loading application...</p></main>
  }

  if (error || !application) {
    return (
      <main>
        <h1>Application Details</h1>
        <p role="alert">{error ?? 'Unable to load this application.'}</p>
        <Link to="/">Back to applications</Link>
      </main>
    )
  }

  return (
    <main>
      <h1>Application Details</h1>
      {successMessage && <p className="alert alert-success" role="status">{successMessage}</p>}
      <dl>
        <dt>Company</dt>
        <dd>{application.company}</dd>
        <dt>Job title</dt>
        <dd>{application.jobTitle}</dd>
        <dt>Application date</dt>
        <dd>{application.date}</dd>
        <dt>Location</dt>
        <dd>{application.location || '—'}</dd>
        <dt>Status</dt>
        <dd>{application.status}</dd>
        <dt>Notes</dt>
        <dd>{application.notes || '—'}</dd>
      </dl>
      <Link className="btn btn-primary me-2" to={`/applications/${application.id}/edit`}>
        Edit
      </Link>
      <Link className="btn btn-secondary" to="/">Back to applications</Link>
    </main>
  )
}

export default ApplicationDetailsPage
