import api from '../api/axiosInstance'
import type { Application } from './applicationDto'

export async function getApplications(): Promise<Application[]> {
  const response = await api.get<Application[]>('/applications')
  return response.data
}
