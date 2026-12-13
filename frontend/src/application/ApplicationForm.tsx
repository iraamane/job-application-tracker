import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import type { ApiError } from '../api/apiError'
import type {
  Application,
  ApplicationStatus,
  CreateApplicationRequest,
  UpdateApplicationRequest,
} from './applicationDto'

type FormValues = {
  company: string
  jobTitle: string
  date: string
  location: string
  notes: string
  status: ApplicationStatus
}

interface CommonApplicationFormProps {
  error: ApiError | null
  submitting: boolean
}

type ApplicationFormProps =
  | (CommonApplicationFormProps & {
      mode: 'create'
      onSubmit: (request: CreateApplicationRequest) => void
    })
  | (CommonApplicationFormProps & {
      mode: 'edit'
      initialApplication: Application
      onSubmit: (request: UpdateApplicationRequest) => void
    })

function localDateTimeValue(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

function ApplicationForm(props: ApplicationFormProps) {
  const { error, submitting } = props
  const [values, setValues] = useState<FormValues>(() => {
    const application = props.mode === 'edit' ? props.initialApplication : null
    return {
      company: application?.company ?? '',
      jobTitle: application?.jobTitle ?? '',
      date: application?.date ?? localDateTimeValue(new Date()),
      location: application?.location ?? '',
      notes: application?.notes ?? '',
      status: application?.status ?? 'APPLIED',
    }
  })

  const fieldErrors = error?.fieldErrors ?? {}
  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const request = {
      company: values.company,
      jobTitle: values.jobTitle,
      date: values.date,
      location: values.location || null,
      notes: values.notes || null,
    }

    if (props.mode === 'edit') {
      props.onSubmit({ ...request, status: values.status })
    } else {
      props.onSubmit(request)
    }
  }

  const fieldClassName = (field: keyof FormValues) =>
    `form-control${fieldErrors[field] ? ' is-invalid' : ''}`

  return (
    <form onSubmit={handleSubmit}>
      {error && !error.fieldErrors && (
        <div className="alert alert-danger" role="alert">{error.message}</div>
      )}
      <div className="mb-3">
        <label className="form-label" htmlFor="company">Company</label>
        <input
          className={fieldClassName('company')}
          id="company"
          maxLength={150}
          onChange={(event) => updateField('company', event.target.value)}
          required
          value={values.company}
        />
        {fieldErrors.company && <div className="invalid-feedback">{fieldErrors.company}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="jobTitle">Job title</label>
        <input
          className={fieldClassName('jobTitle')}
          id="jobTitle"
          maxLength={150}
          onChange={(event) => updateField('jobTitle', event.target.value)}
          required
          value={values.jobTitle}
        />
        {fieldErrors.jobTitle && <div className="invalid-feedback">{fieldErrors.jobTitle}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="date">Application date</label>
        <input
          className={fieldClassName('date')}
          id="date"
          onChange={(event) => updateField('date', event.target.value)}
          required
          step="1"
          type="datetime-local"
          value={values.date}
        />
        {fieldErrors.date && <div className="invalid-feedback">{fieldErrors.date}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="location">Location (optional)</label>
        <input
          className={fieldClassName('location')}
          id="location"
          maxLength={150}
          onChange={(event) => updateField('location', event.target.value)}
          value={values.location}
        />
        {fieldErrors.location && <div className="invalid-feedback">{fieldErrors.location}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="notes">Notes (optional)</label>
        <textarea
          className={fieldClassName('notes')}
          id="notes"
          maxLength={2000}
          onChange={(event) => updateField('notes', event.target.value)}
          rows={4}
          value={values.notes}
        />
        {fieldErrors.notes && <div className="invalid-feedback">{fieldErrors.notes}</div>}
      </div>
      {props.mode === 'edit' && (
        <div className="mb-3">
          <label className="form-label" htmlFor="status">Status</label>
          <select
            className={fieldClassName('status')}
            id="status"
            onChange={(event) => updateField('status', event.target.value)}
            required
            value={values.status}
          >
            <option value="APPLIED">Applied</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
            <option value="CANCELED">Canceled</option>
          </select>
          {fieldErrors.status && <div className="invalid-feedback">{fieldErrors.status}</div>}
        </div>
      )}
      <button className="btn btn-primary me-2" disabled={submitting} type="submit">
        {submitting ? 'Saving...' : props.mode === 'create' ? 'Create Application' : 'Save Changes'}
      </button>
      <Link className="btn btn-secondary" to="/">Cancel</Link>
    </form>
  )
}

export default ApplicationForm
