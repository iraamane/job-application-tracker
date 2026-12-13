import api from '../api/axiosInstance'
import type {
  Application,
  CreateApplicationRequest,
  UpdateApplicationRequest,
} from './applicationDto'

export async function getApplications(): Promise<Application[]> {
  const response = await api.get<Application[]>('/applications')
  return response.data
}

export async function getApplication(id: number): Promise<Application> {
  const response = await api.get<Application>(`/applications/${id}`)
  return response.data
}

export async function createApplication(
  application: CreateApplicationRequest,
): Promise<Application> {
  const response = await api.post<Application>('/applications', application)
  return response.data
}

export async function updateApplication(
  id: number,
  application: UpdateApplicationRequest,
): Promise<Application> {
  const response = await api.put<Application>(`/applications/${id}`, application)
  return response.data
}

export async function deleteApplication(id: number): Promise<void> {
  await api.delete<void>(`/applications/${id}`)
}
