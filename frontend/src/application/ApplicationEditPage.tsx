import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { normalizeApiError, type ApiError } from '../api/apiError'
import { getApplication, updateApplication } from './applicationApi'
import ApplicationForm from './ApplicationForm'
import type { Application, UpdateApplicationRequest } from './applicationDto'

function ApplicationEditPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const navigate = useNavigate()
  const [application, setApplication] = useState<Application | null>(null)
  const [error, setError] = useState<ApiError | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    let active = true

    const fetchApplication = async () => {
      if (!Number.isInteger(id) || id <= 0) {
        setError({ message: 'Application not found.' })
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
          setError(normalizeApiError(caught))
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

  const handleSubmit = async (request: UpdateApplicationRequest) => {
    setSubmitting(true)
    setError(null)
    try {
      await updateApplication(id, request)
      navigate(`/applications/${id}`, {
        state: { successMessage: 'Application updated successfully.' },
      })
    } catch (caught: unknown) {
      setError(normalizeApiError(caught))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <main><h1>Edit Application</h1><p role="status">Loading application...</p></main>
  }

  if (!application) {
    return (
      <main>
        <h1>Edit Application</h1>
        <p role="alert">{error?.message ?? 'Unable to load this application.'}</p>
        <Link to="/">Back to applications</Link>
      </main>
    )
  }

  return (
    <main>
      <h1>Edit Application</h1>
      <ApplicationForm
        error={error}
        initialApplication={application}
        mode="edit"
        onSubmit={(request) => void handleSubmit(request)}
        submitting={submitting}
      />
    </main>
  )
}

export default ApplicationEditPage
