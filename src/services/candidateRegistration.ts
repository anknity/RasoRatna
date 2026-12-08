import { CandidateStatus } from '../data/careersFormData'

export interface JobSeekerFormState {
  // Section 1: Personal Information
  fullName: string
  fatherOrGuardianName: string
  mobile: string
  whatsapp: string
  sameAsMobile: boolean
  email: string
  age: string
  gender: string
  currentDistrict: string
  currentCityVillage: string
  fullAddress: string

  // Section 2: Educational Qualification
  highestQualification: string
  courseTradeDegree: string
  passingYear: string
  institutionName: string

  // Section 3: Job Preference
  jobRoles: string[]
  otherJobRole: string
  preferredLocations: string[]
  willingToRelocate: string
  preferredSalary: string
  preferredJobTypes: string[]
  preferredShift: string

  // Section 4: Experience & Skills
  workExperience: string
  previousCompany: string
  previousDesignation: string
  skillsDetails: string
  currentlyEmployed: string
  expectedJoiningTime: string

  // Section 5: Documents
  resumeLink: string
  resumeFileUrl: string
  resumeFileName: string
  resumeCloudinaryId: string

  // Section 6: Consent & Declaration (never pre-ticked)
  consentAccurate: boolean
  consentContact: boolean
  consentNoGuarantee: boolean
  consentShareEmployer: boolean
  dataRightsNote: string
}

export interface MongoCandidateDocument {
  registrationId?: string
  candidateName: string
  mobile: string
  whatsapp: string
  email: string
  qualification: string
  jobProfile: string[]
  preferredLocation: string[]
  experience: string
  salaryExpectation: string
  registrationDate: string
  consent: {
    accurate: boolean
    contactAllowed: boolean
    noGuaranteeAcknowledged: boolean
    shareWithEmployers: boolean
    consentedAt: string
  }
  status: CandidateStatus
  notes: string
  personal: {
    fullName: string
    fatherOrGuardianName: string
    mobile: string
    whatsapp: string
    email: string
    age: number | null
    gender: string
    currentDistrict: string
    currentCityVillage: string
    fullAddress: string
  }
  education: {
    highestQualification: string
    courseTradeDegree: string
    passingYear: string
    institutionName: string
  }
  preferences: {
    jobRoles: string[]
    otherJobRole: string
    preferredLocations: string[]
    willingToRelocate: string
    preferredSalary: string
    preferredJobTypes: string[]
    preferredShift: string
  }
  workHistory: {
    workExperience: string
    previousCompany: string
    previousDesignation: string
    skillsDetails: string
    currentlyEmployed: string
    expectedJoiningTime: string
  }
  documents: {
    resumeLink: string
    resumeFileUrl: string
    resumeFileName: string
    resumeCloudinaryId: string
  }
  dataRightsNote: string
}

export interface RegistrationSubmitResult {
  savedToDatabase: boolean
  registrationId: string
  document: MongoCandidateDocument
  endpoint: string
}

export interface ResumeUploadResult {
  url: string
  publicId: string
  fileName: string
  bytes: number
}

export const INITIAL_JOB_SEEKER_FORM: JobSeekerFormState = {
  fullName: '',
  fatherOrGuardianName: '',
  mobile: '',
  whatsapp: '',
  sameAsMobile: false,
  email: '',
  age: '',
  gender: '',
  currentDistrict: '',
  currentCityVillage: '',
  fullAddress: '',

  highestQualification: '',
  courseTradeDegree: '',
  passingYear: '',
  institutionName: '',

  jobRoles: [],
  otherJobRole: '',
  preferredLocations: [],
  willingToRelocate: '',
  preferredSalary: '',
  preferredJobTypes: [],
  preferredShift: '',

  workExperience: '',
  previousCompany: '',
  previousDesignation: '',
  skillsDetails: '',
  currentlyEmployed: '',
  expectedJoiningTime: '',

  resumeLink: '',
  resumeFileUrl: '',
  resumeFileName: '',
  resumeCloudinaryId: '',

  consentAccurate: false,
  consentContact: false,
  consentNoGuarantee: false,
  consentShareEmployer: false,
  dataRightsNote: '',
}

function getApiBase(): string {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  return (viteEnv?.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

export async function uploadResumeFile(file: File): Promise<ResumeUploadResult> {
  const ext = file.name.split('.').pop()?.toLowerCase() || ''
  if (!['pdf', 'doc', 'docx'].includes(ext)) {
    throw new Error('Only PDF, DOC, or DOCX files are allowed for resume upload.')
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Resume file size must be 5 MB or less.')
  }

  const base64 = arrayBufferToBase64(await file.arrayBuffer())
  const res = await fetch(`${getApiBase()}/api/upload-resume`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      filename: file.name,
      mimeType: file.type || 'application/octet-stream',
      base64,
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.message || `Resume upload failed (HTTP ${res.status}).`)
  }
  return {
    url: String(data.url),
    publicId: String(data.publicId),
    fileName: String(data.fileName || file.name),
    bytes: Number(data.bytes || file.size),
  }
}

export function buildMongoCandidatePayload(form: JobSeekerFormState): MongoCandidateDocument {
  const nowIso = new Date().toISOString()
  const cleanMobile = form.mobile.trim()
  const cleanWhatsapp = form.sameAsMobile ? cleanMobile : form.whatsapp.trim() || cleanMobile
  const resolvedRoles = form.jobRoles.map((r) =>
    r === 'Other' && form.otherJobRole.trim() ? `Other: ${form.otherJobRole.trim()}` : r
  )
  const parsedAge = form.age.trim() ? Number(form.age.trim()) : null

  return {
    candidateName: form.fullName.trim(),
    mobile: cleanMobile,
    whatsapp: cleanWhatsapp,
    email: form.email.trim(),
    qualification: form.highestQualification,
    jobProfile: resolvedRoles,
    preferredLocation: [...form.preferredLocations],
    experience: form.workExperience,
    salaryExpectation: form.preferredSalary.trim(),
    registrationDate: nowIso,
    consent: {
      accurate: form.consentAccurate,
      contactAllowed: form.consentContact,
      noGuaranteeAcknowledged: form.consentNoGuarantee,
      shareWithEmployers: form.consentShareEmployer,
      consentedAt: nowIso,
    },
    status: 'Registered',
    notes: form.skillsDetails.trim(),

    personal: {
      fullName: form.fullName.trim(),
      fatherOrGuardianName: form.fatherOrGuardianName.trim(),
      mobile: cleanMobile,
      whatsapp: cleanWhatsapp,
      email: form.email.trim(),
      age: parsedAge !== null && Number.isFinite(parsedAge) ? parsedAge : null,
      gender: form.gender,
      currentDistrict: form.currentDistrict.trim(),
      currentCityVillage: form.currentCityVillage.trim(),
      fullAddress: form.fullAddress.trim(),
    },
    education: {
      highestQualification: form.highestQualification,
      courseTradeDegree: form.courseTradeDegree.trim(),
      passingYear: form.passingYear.trim(),
      institutionName: form.institutionName.trim(),
    },
    preferences: {
      jobRoles: resolvedRoles,
      otherJobRole: form.otherJobRole.trim(),
      preferredLocations: [...form.preferredLocations],
      willingToRelocate: form.willingToRelocate,
      preferredSalary: form.preferredSalary.trim(),
      preferredJobTypes: [...form.preferredJobTypes],
      preferredShift: form.preferredShift,
    },
    workHistory: {
      workExperience: form.workExperience,
      previousCompany: form.previousCompany.trim(),
      previousDesignation: form.previousDesignation.trim(),
      skillsDetails: form.skillsDetails.trim(),
      currentlyEmployed: form.currentlyEmployed,
      expectedJoiningTime: form.expectedJoiningTime,
    },
    documents: {
      resumeLink: form.resumeLink.trim(),
      resumeFileUrl: form.resumeFileUrl.trim(),
      resumeFileName: form.resumeFileName.trim(),
      resumeCloudinaryId: form.resumeCloudinaryId.trim(),
    },
    dataRightsNote: form.dataRightsNote.trim(),
  }
}

export async function submitCandidateRegistration(
  form: JobSeekerFormState
): Promise<RegistrationSubmitResult> {
  const document = buildMongoCandidatePayload(form)
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  const configuredUrl = viteEnv?.VITE_CANDIDATE_API_URL?.trim()
  const endpoint = configuredUrl || `${getApiBase()}/api/candidates/register`

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(document),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.message || `Unable to submit registration (HTTP ${res.status}).`)
  }

  return {
    savedToDatabase: true,
    registrationId: String(data.registrationId || `SRR-${Date.now().toString(36).toUpperCase()}`),
    document,
    endpoint,
  }
}
