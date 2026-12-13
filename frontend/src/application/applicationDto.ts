export type ApplicationStatus = 'APPLIED' | 'ACCEPTED' | 'REJECTED' | 'CANCELED'

export interface Application {
  id: number
  company: string
  jobTitle: string
  date: string
  location: string | null
  status: ApplicationStatus
  notes: string | null
}

export interface CreateApplicationRequest {
  company: string
  jobTitle: string
  date: string
  location: string | null
  notes: string | null
}

export interface UpdateApplicationRequest extends CreateApplicationRequest {
  status: ApplicationStatus
}
