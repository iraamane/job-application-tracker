import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      error.message = error.response
        ? "We couldn't complete the request. Please try again."
        : 'Unable to connect. Check your connection and try again.'
    }

    return Promise.reject(error)
  },
)

export default api