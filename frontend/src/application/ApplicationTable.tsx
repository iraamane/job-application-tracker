import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { normalizeApiError } from '../api/apiError'
import { deleteApplication, getApplications } from './applicationApi'
import type { Application } from './applicationDto'

function ApplicationTable() {
  const [applications, setApplications] = useState<Application[]>([])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  useEffect(() => {
    let active = true
    const fetchApplications = async () => {
      try {
        const result = await getApplications()
        if (active) {
          setApplications(result)
          setError(null)
        }
      } catch (error: unknown) {
        if (active) {
          setError(normalizeApiError(error).message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void fetchApplications()
    return () => {
      active = false
    }
  }, [])

  const handleDelete = async (application: Application) => {
    if (!window.confirm(`Delete the application at ${application.company}?`)) {
      return
    }

    setDeletingId(application.id)
    setError(null)
    setSuccess(null)

    try {
      await deleteApplication(application.id)
      setApplications((current) => current.filter((item) => item.id !== application.id))
      setSuccess('Application deleted.')
    } catch (error: unknown) {
      setError(normalizeApiError(error).message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {success && <p className="alert alert-success" role="status">{success}</p>}
      {loading && <p role="status">Loading applications...</p>}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Company</th>
            <th>Job title</th>
            <th>Location</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!loading && !error && applications.length === 0 && (
            <tr>
              <td colSpan={6}>No applications yet. Add your first application to get started.</td>
            </tr>
          )}
          {applications.map((application) => (
            <tr key={application.id}>
              <td>{application.company}</td>
              <td>{application.jobTitle}</td>
              <td>{application.location}</td>
              <td>{application.status}</td>
              <td>{application.date}</td>
              <td>
                <Link className="btn btn-sm btn-outline-primary me-2" to={`/applications/${application.id}`}>
                  View
                </Link>
                <Link className="btn btn-sm btn-outline-secondary me-2" to={`/applications/${application.id}/edit`}>
                  Edit
                </Link>
                <button
                  className="btn btn-sm btn-outline-danger"
                  disabled={deletingId !== null}
                  onClick={() => void handleDelete(application)}
                  type="button"
                >
                  {deletingId === application.id ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default ApplicationTable
