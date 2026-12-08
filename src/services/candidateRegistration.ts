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

  // Section 6: Consent & Declaration (never pre-ticked)
  consentAccurate: boolean
  consentContact: boolean
  consentNoGuarantee: boolean
  consentShareEmployer: boolean
  dataRightsNote: string
}

/**
 * MongoDB collection document structure (`candidates`) matching both
 * detailed 6-section form fields and the Suggested Candidate Database Columns.
 */
export interface MongoCandidateDocument {
  // Top-level summary fields for quick table queries & indexing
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

  // Structured sub-documents for full candidate profile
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
  }
  dataRightsNote: string
}

export interface RegistrationSubmitResult {
  savedToDatabase: boolean
  registrationId: string
  document: MongoCandidateDocument
  endpoint: string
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

  consentAccurate: false,
  consentContact: false,
  consentNoGuarantee: false,
  consentShareEmployer: false,
  dataRightsNote: '',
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
    },
    dataRightsNote: form.dataRightsNote.trim(),
  }
}

/**
 * Submits candidate registration JSON to MongoDB-backed REST endpoint when available.
 * Set `VITE_CANDIDATE_API_URL` (e.g. `https://api.yourdomain.com/api/candidates/register`)
 * when your Node/Express/Fastify + MongoDB backend is deployed.
 */
export async function submitCandidateRegistration(
  form: JobSeekerFormState
): Promise<RegistrationSubmitResult> {
  const document = buildMongoCandidatePayload(form)
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  const configuredUrl = viteEnv?.VITE_CANDIDATE_API_URL?.trim()
  const endpoint = configuredUrl || '/api/candidates/register'

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(document),
    })

    if (res.ok) {
      const data = await res.json().catch(() => ({}))
      const registrationId =
        data?.registrationId || data?.id || data?._id || `SRR-${Date.now().toString(36).toUpperCase()}`
      return {
        savedToDatabase: true,
        registrationId: String(registrationId),
        document,
        endpoint,
      }
    }

    // If a custom MongoDB endpoint was explicitly configured and returned an error, surface it clearly.
    if (configuredUrl) {
      const errBody = await res.json().catch(() => ({}))
      throw new Error(errBody?.message || `Server returned HTTP ${res.status}`)
    }
  } catch (err) {
    if (configuredUrl) {
      throw err instanceof Error ? err : new Error('Failed to reach candidate registration API.')
    }
  }

  // Fallback when running as a static frontend before MongoDB API is wired
  return {
    savedToDatabase: false,
    registrationId: `SRR-DRAFT-${Date.now().toString(36).toUpperCase()}`,
    document,
    endpoint,
  }
}
