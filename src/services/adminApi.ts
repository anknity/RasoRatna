import { CandidateStatus } from '../data/careersFormData'

const TOKEN_STORAGE_KEY = 'srr_admin_token'

export type InquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Closed'

export const INQUIRY_STATUS_VALUES: InquiryStatus[] = ['New', 'Contacted', 'Quoted', 'Closed']

export interface AdminCandidateRecord {
  _id: string
  registrationId?: string
  candidateName: string
  mobile: string
  whatsapp?: string
  email?: string
  qualification: string
  jobProfile: string[]
  preferredLocation: string[]
  experience: string
  salaryExpectation?: string
  registrationDate: string
  status: CandidateStatus
  notes?: string
  adminNotes?: string
  personal?: {
    fullName?: string
    fatherOrGuardianName?: string
    mobile?: string
    whatsapp?: string
    email?: string
    age?: number | null
    gender?: string
    currentDistrict?: string
    currentCityVillage?: string
    fullAddress?: string
  }
  education?: {
    highestQualification?: string
    courseTradeDegree?: string
    passingYear?: string
    institutionName?: string
  }
  preferences?: {
    jobRoles?: string[]
    otherJobRole?: string
    preferredLocations?: string[]
    willingToRelocate?: string
    preferredSalary?: string
    preferredJobTypes?: string[]
    preferredShift?: string
  }
  workHistory?: {
    workExperience?: string
    previousCompany?: string
    previousDesignation?: string
    skillsDetails?: string
    currentlyEmployed?: string
    expectedJoiningTime?: string
  }
  documents?: {
    resumeLink?: string
    resumeFileUrl?: string
    resumeFileName?: string
    resumeCloudinaryId?: string
  }
  dataRightsNote?: string
}

export interface AdminInquiryRecord {
  _id: string
  inquiryId?: string
  source: string
  companyName?: string
  contactPerson?: string
  phone?: string
  email?: string
  engagementModel?: string
  sector?: string
  location?: string
  headcount?: string
  shiftPattern?: string
  timeline?: string
  notes?: string
  status: InquiryStatus
  adminNotes?: string
  createdAt: string
}

export interface AdminOverviewData {
  cloudinaryConfigured: boolean
  stats: {
    totalCandidates: number
    byStatus: Record<string, number>
    totalInquiries: number
    newInquiries: number
  }
  recentCandidates: AdminCandidateRecord[]
  recentInquiries: AdminInquiryRecord[]
}

function getApiBase(): string {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  return (viteEnv?.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')
}

export function getStoredAdminToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function setStoredAdminToken(token: string) {
  try {
    if (token) sessionStorage.setItem(TOKEN_STORAGE_KEY, token)
    else sessionStorage.removeItem(TOKEN_STORAGE_KEY)
  } catch {}
}

async function adminFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getStoredAdminToken()
  const headers: Record<string, string> = {
    ...(init.headers as Record<string, string> | undefined),
  }
  if (init.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${getApiBase()}${path}`, {
    ...init,
    headers,
    credentials: 'include',
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401) setStoredAdminToken('')
    throw new Error(data?.message || `HTTP ${res.status}`)
  }
  return data as T
}

export async function loginAdmin(username: string, password: string): Promise<{ username: string }> {
  const res = await adminFetch<{ ok: boolean; token: string; user: { username: string } }>(
    '/api/admin/login',
    {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }
  )
  if (res.token) setStoredAdminToken(res.token)
  return res.user
}

export async function logoutAdmin(): Promise<void> {
  try {
    await adminFetch('/api/admin/logout', { method: 'POST' })
  } finally {
    setStoredAdminToken('')
  }
}

export async function checkAdminSession(): Promise<{ authenticated: boolean; username?: string }> {
  try {
    return await adminFetch<{ authenticated: boolean; username: string }>('/api/admin/me')
  } catch {
    return { authenticated: false }
  }
}

export async function fetchAdminOverview(): Promise<AdminOverviewData> {
  return adminFetch<AdminOverviewData>('/api/admin/overview')
}

export async function fetchAdminCandidates(
  status = 'All',
  q = ''
): Promise<AdminCandidateRecord[]> {
  const params = new URLSearchParams()
  if (status && status !== 'All') params.set('status', status)
  if (q.trim()) params.set('q', q.trim())
  const data = await adminFetch<{ candidates: AdminCandidateRecord[] }>(
    `/api/admin/candidates?${params.toString()}`
  )
  return data.candidates || []
}

export async function updateAdminCandidate(
  id: string,
  patch: { status?: CandidateStatus; adminNotes?: string }
): Promise<AdminCandidateRecord> {
  const data = await adminFetch<{ candidate: AdminCandidateRecord }>(`/api/admin/candidates/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })
  return data.candidate
}

export async function deleteAdminCandidate(id: string): Promise<void> {
  await adminFetch(`/api/admin/candidates/${id}`, { method: 'DELETE' })
}

export async function fetchAdminInquiries(status = 'All', q = ''): Promise<AdminInquiryRecord[]> {
  const params = new URLSearchParams()
  if (status && status !== 'All') params.set('status', status)
  if (q.trim()) params.set('q', q.trim())
  const data = await adminFetch<{ inquiries: AdminInquiryRecord[] }>(
    `/api/admin/inquiries?${params.toString()}`
  )
  return data.inquiries || []
}

export async function updateAdminInquiry(
  id: string,
  patch: { status?: InquiryStatus; adminNotes?: string }
): Promise<AdminInquiryRecord> {
  const data = await adminFetch<{ inquiry: AdminInquiryRecord }>(`/api/admin/inquiries/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })
  return data.inquiry
}

export async function deleteAdminInquiry(id: string): Promise<void> {
  await adminFetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' })
}

export async function fetchAdminResumeBlob(
  candidateId: string,
  mode: 'view' | 'download'
): Promise<{ blobUrl: string; fileName: string }> {
  const token = getStoredAdminToken()
  const headers: Record<string, string> = {}
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(
    `${getApiBase()}/api/admin/candidates/${encodeURIComponent(candidateId)}/resume?mode=${mode}`,
    {
      method: 'GET',
      headers,
      credentials: 'include',
    }
  )

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err?.message || `Failed to load resume (HTTP ${res.status}).`)
  }

  const cd = res.headers.get('content-disposition') || ''
  const fnMatch = cd.match(/filename="?([^";]+)"?/i)
  const fileName = fnMatch?.[1] || 'resume.pdf'
  const blob = await res.blob()
  return { blobUrl: URL.createObjectURL(blob), fileName }
}
