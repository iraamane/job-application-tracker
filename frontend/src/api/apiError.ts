import axios from 'axios'

export interface ApiError {
  message: string
  fieldErrors?: Record<string, string>
}

const fallbackMessage = 'Something went wrong. Please try again.'
const networkMessage = 'Unable to connect. Check your connection and try again.'
const timeoutMessage = 'The request timed out. Please try again.'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isStringRecord(value: Record<string, unknown>): value is Record<string, string> {
  return Object.values(value).every((entry) => typeof entry === 'string')
}

export function normalizeApiError(error: unknown): ApiError {
  if (!axios.isAxiosError(error)) {
    return { message: fallbackMessage }
  }

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return { message: timeoutMessage }
  }

  if (!error.response) {
    return { message: networkMessage }
  }

  const payload: unknown = error.response.data
  if (!isRecord(payload)) {
    return { message: fallbackMessage }
  }

  if (
    error.response.status === 400
    && !Object.prototype.hasOwnProperty.call(payload, 'message')
    && Object.keys(payload).length > 0
    && isStringRecord(payload)
  ) {
    return {
      message: 'Please correct the highlighted fields.',
      fieldErrors: payload,
    }
  }

  if (typeof payload.message === 'string' && payload.message.trim().length > 0) {
    return { message: payload.message }
  }

  return { message: fallbackMessage }
}
