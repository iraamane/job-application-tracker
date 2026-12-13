import { useState } from 'react'
import { useNavigate } from 'react-router'
import { normalizeApiError, type ApiError } from '../api/apiError'
import { createApplication } from './applicationApi'
import ApplicationForm from './ApplicationForm'
import type { CreateApplicationRequest } from './applicationDto'

function ApplicationCreatePage() {
  const navigate = useNavigate()
  const [error, setError] = useState<ApiError | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (request: CreateApplicationRequest) => {
    setSubmitting(true)
    setError(null)
    try {
      await createApplication(request)
      navigate('/', { state: { successMessage: 'Application created successfully.' } })
    } catch (error: unknown) {
      setError(normalizeApiError(error))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main>
      <h1>Add Application</h1>
      <ApplicationForm
        error={error}
        mode="create"
        onSubmit={(request) => void handleSubmit(request)}
        submitting={submitting}
      />
    </main>
  )
}

export default ApplicationCreatePage
