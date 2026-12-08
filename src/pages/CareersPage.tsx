import { FormEvent, useMemo, useState } from 'react'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import {
  CAREERS_SECTIONS,
  CONSENT_ITEMS,
  EXPERIENCE_OPTIONS,
  GENDER_OPTIONS,
  JOB_ROLE_OPTIONS,
  JOB_TYPE_OPTIONS,
  JOINING_TIME_OPTIONS,
  LATER_STAGE_DOCUMENTS,
  PRIVACY_NOTICE_PARAGRAPHS,
  QUALIFICATION_OPTIONS,
  RELOCATE_OPTIONS,
  SHIFT_OPTIONS,
  WORK_LOCATION_OPTIONS,
} from '../data/careersFormData'
import {
  INITIAL_JOB_SEEKER_FORM,
  JobSeekerFormState,
  RegistrationSubmitResult,
  submitCandidateRegistration,
  uploadResumeFile,
} from '../services/candidateRegistration'
import '../components/Contact.css'
import './Pages.css'
import './CareersPage.css'

const CAREERS_HELPDESK_PHONE_DIGITS = '918299122920'
const CAREERS_HELPDESK_PHONE_DISPLAY = '+91-8299122920'

type FormErrors = Partial<Record<keyof JobSeekerFormState | 'form', string>>

function toggleArrayItem(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value]
}

function isValidIndianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '')
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'))
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export default function CareersPage() {
  const [form, setForm] = useState<JobSeekerFormState>(INITIAL_JOB_SEEKER_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [uploadingResume, setUploadingResume] = useState(false)
  const [resumeError, setResumeError] = useState('')
  const [resumeLocalPreviewUrl, setResumeLocalPreviewUrl] = useState('')
  const [result, setResult] = useState<RegistrationSubmitResult | null>(null)

  const requiredChecksCompleted = useMemo(() => {
    const checks = [
      Boolean(form.fullName.trim()),
      isValidIndianPhone(form.mobile),
      Boolean(form.currentDistrict.trim()),
      Boolean(form.currentCityVillage.trim()),
      Boolean(form.highestQualification),
      form.jobRoles.length > 0,
      form.preferredLocations.length > 0,
      Boolean(form.willingToRelocate),
      form.preferredJobTypes.length > 0,
      Boolean(form.workExperience),
      Boolean(form.expectedJoiningTime),
      form.consentAccurate,
      form.consentContact,
      form.consentNoGuarantee,
      form.consentShareEmployer,
    ]
    return checks.filter(Boolean).length
  }, [form])

  const requiredTotal = 15
  const progressPct = Math.round((requiredChecksCompleted / requiredTotal) * 100)

  const clearError = (field: keyof FormErrors) => {
    if (errors[field] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        delete next.form
        return next
      })
    }
  }

  const updateField = <K extends keyof JobSeekerFormState>(
    field: K,
    value: JobSeekerFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    clearError(field)
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}

    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name as per documents.'
    }
    if (!form.mobile.trim() || !isValidIndianPhone(form.mobile)) {
      next.mobile = 'Please enter a valid 10-digit mobile number.'
    }
    if (form.whatsapp.trim() && !form.sameAsMobile && !isValidIndianPhone(form.whatsapp)) {
      next.whatsapp = 'Please enter a valid 10-digit WhatsApp number or leave blank.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.currentDistrict.trim()) {
      next.currentDistrict = 'Current district is required.'
    }
    if (!form.currentCityVillage.trim()) {
      next.currentCityVillage = 'Current city or village is required.'
    }
    if (!form.highestQualification) {
      next.highestQualification = 'Please select your highest qualification.'
    }
    if (form.jobRoles.length === 0) {
      next.jobRoles = 'Select at least one job role you are looking for.'
    }
    if (form.preferredLocations.length === 0) {
      next.preferredLocations = 'Select at least one preferred work location.'
    }
    if (!form.willingToRelocate) {
      next.willingToRelocate = 'Please confirm your relocation preference.'
    }
    if (form.preferredJobTypes.length === 0) {
      next.preferredJobTypes = 'Select at least one preferred job type.'
    }
    if (!form.workExperience) {
      next.workExperience = 'Please select your work experience level.'
    }
    if (!form.expectedJoiningTime) {
      next.expectedJoiningTime = 'Please select your expected joining time.'
    }
    if (form.resumeLink.trim() && !isValidHttpUrl(form.resumeLink.trim())) {
      next.resumeLink = 'Please enter a valid http:// or https:// link.'
    }
    if (!form.consentAccurate) {
      next.consentAccurate = 'Please confirm your information is accurate.'
    }
    if (!form.consentContact) {
      next.consentContact = 'Please confirm communication consent.'
    }
    if (!form.consentNoGuarantee) {
      next.consentNoGuarantee = 'Please acknowledge that registration does not guarantee employment.'
    }
    if (!form.consentShareEmployer) {
      next.consentShareEmployer = 'Please acknowledge profile sharing for relevant vacancies.'
    }

    return next
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const validation = validate()
    if (Object.keys(validation).length > 0) {
      validation.form = 'Please complete all highlighted required fields and consent declarations.'
      setErrors(validation)
      const firstKey = Object.keys(validation).find((k) => k !== 'form')
      if (firstKey) {
        document.getElementById(`field-${firstKey}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      }
      return
    }

    setSubmitting(true)
    setErrors({})
    try {
      const submitRes = await submitCandidateRegistration(form)
      setResult(submitRes)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setErrors({
        form:
          err instanceof Error
            ? err.message
            : 'Unable to submit registration right now. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const buildShareText = (res: RegistrationSubmitResult) => {
    const doc = res.document
    return (
      `SHREE RaSo RATNA — Job Seeker Registration (${res.registrationId})\n` +
      `Name: ${doc.candidateName}\n` +
      `Mobile: ${doc.mobile}\n` +
      `Location: ${doc.personal.currentCityVillage}, ${doc.personal.currentDistrict}\n` +
      `Qualification: ${doc.qualification}\n` +
      `Job Roles: ${doc.jobProfile.join(', ')}\n` +
      `Preferred Work Locations: ${doc.preferredLocation.join(', ')}\n` +
      `Experience: ${doc.experience}\n` +
      `Joining Time: ${doc.workHistory.expectedJoiningTime}\n` +
      `Expected Salary: ${doc.salaryExpectation || 'Not specified'}\n` +
      (doc.documents.resumeFileUrl
        ? `Resume Document: ${doc.documents.resumeFileUrl}\n`
        : doc.documents.resumeLink
          ? `Resume Link: ${doc.documents.resumeLink}\n`
          : '')
    )
  }

  const handleResumeChange = async (file?: File | null) => {
    if (!file) return
    setResumeError('')
    setUploadingResume(true)
    try {
      const up = await uploadResumeFile(file)
      if (resumeLocalPreviewUrl) URL.revokeObjectURL(resumeLocalPreviewUrl)
      setResumeLocalPreviewUrl(URL.createObjectURL(file))
      setForm((prev) => ({
        ...prev,
        resumeFileUrl: up.url,
        resumeFileName: up.fileName,
        resumeCloudinaryId: up.publicId,
      }))
    } catch (err) {
      setResumeError(
        err instanceof Error ? err.message : 'Unable to upload resume file right now.'
      )
    } finally {
      setUploadingResume(false)
    }
  }

  const handleShareWhatsApp = () => {
    if (!result) return
    window.open(
      `https://wa.me/${CAREERS_HELPDESK_PHONE_DIGITS}?text=${encodeURIComponent(buildShareText(result))}`,
      '_blank'
    )
  }

  const handleShareEmail = () => {
    if (!result) return
    const subject = encodeURIComponent(
      `Job Seeker Registration — ${result.document.candidateName} (${result.registrationId})`
    )
    const body = encodeURIComponent(buildShareText(result))
    window.open(`mailto:Shreerasoratna@gmail.com?subject=${subject}&body=${body}`, '_blank')
  }

  const handleReset = () => {
    if (resumeLocalPreviewUrl) {
      URL.revokeObjectURL(resumeLocalPreviewUrl)
      setResumeLocalPreviewUrl('')
    }
    setForm(INITIAL_JOB_SEEKER_FORM)
    setErrors({})
    setResult(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="subpage">
      <PageHeader
        variant="careers"
        badge="Employment Registration · Free"
        title="Job Seeker"
        highlight="Registration"
        subtitle="Register your details to receive information about suitable job vacancies, recruitment drives and employment opportunities. Registration is free and does not guarantee employment."
        breadcrumbs={[{ label: 'Careers' }]}
        visual={
          <div className="cph-card cph-card--dark">
            <div className="cph-card__head">
              <span className="cph-card__title">SHREE RaSo RATNA · Candidate Desk</span>
              <span className="cph-pill cph-pill--lime">100% Free Registration</span>
            </div>
            <div className="cph-meta-grid">
              <div className="cph-meta-box">
                <span>Registration Cost</span>
                <strong>Zero Placement Fee</strong>
              </div>
              <div className="cph-meta-box">
                <span>Job Categories</span>
                <strong>16 Role Tracks</strong>
              </div>
              <div className="cph-meta-box">
                <span>Active Regions</span>
                <strong>Patna, Bihar &amp; Jharkhand</strong>
              </div>
              <div className="cph-meta-box">
                <span>Candidate Helpdesk</span>
                <strong>{CAREERS_HELPDESK_PHONE_DISPLAY}</strong>
              </div>
            </div>
          </div>
        }
      />

      <section className="sub-sec" style={{ paddingTop: '12px' }}>
        <div className="container cr-layout">
          {/* Left Column: Complete 6-Section Form or Closing Message */}
          <div className="cr-form-col">
            {result ? (
              <div className="cr-success-card">
                <div className="cr-success-icon">
                  <Icon icon="lucide:check-circle-2" width={28} />
                </div>
                <span className="pill-tag pill-tag--lime">Registration Submitted</span>
                <h2>THANK YOU FOR REGISTERING WITH SHREE RaSo RATNA</h2>
                <p className="cr-success-sub">
                  We will contact you if a suitable employment opportunity matching your profile becomes available. Opportunities depend on your qualifications, experience, location preferences and employer requirements.
                </p>

                <div className="cr-success-summary">
                  <div className="cr-sum-cell">
                    <span>Reference ID</span>
                    <strong>{result.registrationId}</strong>
                  </div>
                  <div className="cr-sum-cell">
                    <span>Status</span>
                    <strong>{result.document.status}</strong>
                  </div>
                  <div className="cr-sum-cell">
                    <span>Candidate Name</span>
                    <strong>{result.document.candidateName}</strong>
                  </div>
                  <div className="cr-sum-cell">
                    <span>Mobile Number</span>
                    <strong>{result.document.mobile}</strong>
                  </div>
                  <div className="cr-sum-cell">
                    <span>Qualification</span>
                    <strong>{result.document.qualification}</strong>
                  </div>
                  <div className="cr-sum-cell">
                    <span>Preferred Locations</span>
                    <strong>{result.document.preferredLocation.join(', ')}</strong>
                  </div>
                </div>

                {result.savedToDatabase ? (
                  <div className="cr-db-note cr-db-note--saved">
                    <Icon icon="lucide:database-zap" width={18} />
                    <span>
                      Your registration record has been stored cleanly in our recruitment database.
                    </span>
                  </div>
                ) : (
                  <div className="cr-db-note cr-db-note--preview">
                    <Icon icon="lucide:info" width={18} />
                    <span>
                      Your profile has been validated and prepared for our candidate database (MongoDB endpoint <code>{result.endpoint}</code> is ready to connect). You can also send your profile directly to our recruitment desk via WhatsApp or Email below.
                    </span>
                  </div>
                )}

                <div className="cr-success-actions">
                  <button
                    type="button"
                    onClick={handleShareWhatsApp}
                    className="btn-clean-primary"
                  >
                    <Icon icon="mdi:whatsapp" width={18} />
                    <span>Send Profile on WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShareEmail}
                    className="btn-clean-lime"
                  >
                    <Icon icon="lucide:mail" width={16} />
                    <span>Email to Recruitment Desk</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-clean-outline"
                  >
                    Register Another Candidate
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Sticky Progress & Section Jump Nav */}
                <div className="cr-progress-bar">
                  <div className="cr-progress-top">
                    <span className="cr-progress-title">
                      <Icon icon="lucide:clipboard-list" width={17} />
                      <span>SHREE RaSo RATNA – Job Seeker Registration</span>
                    </span>
                    <span className="cr-progress-count">
                      {requiredChecksCompleted} / {requiredTotal} required completed
                    </span>
                  </div>
                  <div className="cr-progress-track" aria-hidden="true">
                    <div className="cr-progress-fill" style={{ width: `${progressPct}%` }} />
                  </div>
                  <nav className="cr-step-nav" aria-label="Form sections">
                    {CAREERS_SECTIONS.map((sec) => (
                      <a key={sec.id} href={`#${sec.id}`} className="cr-step-pill">
                        <span>{sec.step}</span>
                        {sec.label}
                      </a>
                    ))}
                  </nav>
                </div>

                {errors.form && (
                  <div className="cr-error-banner" role="alert">
                    <Icon icon="lucide:alert-circle" width={18} />
                    <span>{errors.form}</span>
                  </div>
                )}

                <form className="cr-form" onSubmit={handleSubmit} noValidate>
                  {/* SECTION 1: PERSONAL INFORMATION */}
                  <section id="sec-personal" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 01</span>
                        <h2 className="cr-section-title">Personal Information</h2>
                        <p className="cr-section-sub">
                          Basic contact and residential details for job matching.
                        </p>
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div
                        id="field-fullName"
                        className={`cc-field ${errors.fullName ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="fullName">
                          1. Full Name (as per documents) <span className="cr-req">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Enter your full legal name"
                        />
                        {errors.fullName && <span className="cr-error-text">{errors.fullName}</span>}
                      </div>

                      <div className="cc-field">
                        <label htmlFor="fatherOrGuardianName">
                          2. Father’s / Guardian’s Name
                        </label>
                        <input
                          id="fatherOrGuardianName"
                          type="text"
                          value={form.fatherOrGuardianName}
                          onChange={(e) => updateField('fatherOrGuardianName', e.target.value)}
                          placeholder="Optional"
                        />
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div
                        id="field-mobile"
                        className={`cc-field ${errors.mobile ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="mobile">
                          3. Mobile Number <span className="cr-req">*</span>
                        </label>
                        <input
                          id="mobile"
                          type="tel"
                          inputMode="tel"
                          value={form.mobile}
                          onChange={(e) => updateField('mobile', e.target.value)}
                          placeholder="10-digit mobile number"
                        />
                        {errors.mobile && <span className="cr-error-text">{errors.mobile}</span>}
                      </div>

                      <div
                        id="field-whatsapp"
                        className={`cc-field ${errors.whatsapp ? 'cr-field--error' : ''}`}
                      >
                        <div className="cr-field-head">
                          <label htmlFor="whatsapp">4. WhatsApp Number (if different)</label>
                          <label className="cr-same-toggle">
                            <input
                              type="checkbox"
                              checked={form.sameAsMobile}
                              onChange={(e) => {
                                const checked = e.target.checked
                                setForm((prev) => ({
                                  ...prev,
                                  sameAsMobile: checked,
                                  whatsapp: checked ? prev.mobile : prev.whatsapp,
                                }))
                                clearError('whatsapp')
                              }}
                            />
                            <span>Same as Mobile</span>
                          </label>
                        </div>
                        <input
                          id="whatsapp"
                          type="tel"
                          inputMode="tel"
                          disabled={form.sameAsMobile}
                          value={form.sameAsMobile ? form.mobile : form.whatsapp}
                          onChange={(e) => updateField('whatsapp', e.target.value)}
                          placeholder="Optional WhatsApp number"
                        />
                        {errors.whatsapp && <span className="cr-error-text">{errors.whatsapp}</span>}
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div
                        id="field-email"
                        className={`cc-field ${errors.email ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="email">5. Email ID</label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="Optional email address"
                        />
                        {errors.email && <span className="cr-error-text">{errors.email}</span>}
                      </div>

                      <div className="cc-field">
                        <label htmlFor="age">6. Age</label>
                        <input
                          id="age"
                          type="number"
                          min={18}
                          max={75}
                          value={form.age}
                          onChange={(e) => updateField('age', e.target.value)}
                          placeholder="Optional (e.g. 24)"
                        />
                      </div>
                    </div>

                    <div className="cc-field">
                      <label>7. Gender</label>
                      <div className="cr-chip-grid" role="radiogroup" aria-label="Gender">
                        {GENDER_OPTIONS.map((opt) => {
                          const selected = form.gender === opt
                          return (
                            <label
                              key={opt}
                              className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="gender"
                                value={opt}
                                checked={selected}
                                onChange={() => updateField('gender', opt)}
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{opt}</span>
                            </label>
                          )
                        })}
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div
                        id="field-currentDistrict"
                        className={`cc-field ${errors.currentDistrict ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="currentDistrict">
                          8. Current District <span className="cr-req">*</span>
                        </label>
                        <input
                          id="currentDistrict"
                          type="text"
                          value={form.currentDistrict}
                          onChange={(e) => updateField('currentDistrict', e.target.value)}
                          placeholder="e.g. Patna / Ranchi"
                        />
                        {errors.currentDistrict && (
                          <span className="cr-error-text">{errors.currentDistrict}</span>
                        )}
                      </div>

                      <div
                        id="field-currentCityVillage"
                        className={`cc-field ${errors.currentCityVillage ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="currentCityVillage">
                          9. Current City / Village <span className="cr-req">*</span>
                        </label>
                        <input
                          id="currentCityVillage"
                          type="text"
                          value={form.currentCityVillage}
                          onChange={(e) => updateField('currentCityVillage', e.target.value)}
                          placeholder="Town, locality or village name"
                        />
                        {errors.currentCityVillage && (
                          <span className="cr-error-text">{errors.currentCityVillage}</span>
                        )}
                      </div>
                    </div>

                    <div className="cc-field">
                      <label htmlFor="fullAddress">10. Full Address</label>
                      <textarea
                        id="fullAddress"
                        rows={2}
                        value={form.fullAddress}
                        onChange={(e) => updateField('fullAddress', e.target.value)}
                        placeholder="Optional street, landmark, pin code"
                      />
                    </div>
                  </section>

                  {/* SECTION 2: EDUCATIONAL QUALIFICATION */}
                  <section id="sec-education" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 02</span>
                        <h2 className="cr-section-title">Educational Qualification</h2>
                        <p className="cr-section-sub">
                          Your highest academic, ITI, diploma, or trade qualification.
                        </p>
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div
                        id="field-highestQualification"
                        className={`cc-field ${errors.highestQualification ? 'cr-field--error' : ''}`}
                      >
                        <label htmlFor="highestQualification">
                          11. Highest Qualification <span className="cr-req">*</span>
                        </label>
                        <select
                          id="highestQualification"
                          value={form.highestQualification}
                          onChange={(e) => updateField('highestQualification', e.target.value)}
                        >
                          <option value="">Select qualification…</option>
                          {QUALIFICATION_OPTIONS.map((q) => (
                            <option key={q} value={q}>
                              {q}
                            </option>
                          ))}
                        </select>
                        {errors.highestQualification && (
                          <span className="cr-error-text">{errors.highestQualification}</span>
                        )}
                      </div>

                      <div className="cc-field">
                        <label htmlFor="courseTradeDegree">12. Course / Trade / Degree Name</label>
                        <input
                          id="courseTradeDegree"
                          type="text"
                          value={form.courseTradeDegree}
                          onChange={(e) => updateField('courseTradeDegree', e.target.value)}
                          placeholder="e.g. Electrician ITI, B.A., B.Com, DCA"
                        />
                      </div>
                    </div>

                    <div className="cc-form-row">
                      <div className="cc-field">
                        <label htmlFor="passingYear">13. Passing Year</label>
                        <input
                          id="passingYear"
                          type="text"
                          value={form.passingYear}
                          onChange={(e) => updateField('passingYear', e.target.value)}
                          placeholder="e.g. 2023 (Optional)"
                        />
                      </div>

                      <div className="cc-field">
                        <label htmlFor="institutionName">14. Institution / College Name</label>
                        <input
                          id="institutionName"
                          type="text"
                          value={form.institutionName}
                          onChange={(e) => updateField('institutionName', e.target.value)}
                          placeholder="Optional school / ITI / college"
                        />
                      </div>
                    </div>
                  </section>

                  {/* SECTION 3: JOB PREFERENCE */}
                  <section id="sec-preference" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 03</span>
                        <h2 className="cr-section-title">Job Preference</h2>
                        <p className="cr-section-sub">
                          Select your target roles, preferred locations, job type, and shift.
                        </p>
                      </div>
                    </div>

                    <div id="field-jobRoles" className="cc-field">
                      <label>
                        15. Type of job looking for <span className="cr-req">*</span>
                      </label>
                      <span className="cr-hint">Select all roles that match your interest or trade.</span>
                      <div className="cr-chip-grid">
                        {JOB_ROLE_OPTIONS.map((role) => {
                          const selected = form.jobRoles.includes(role)
                          return (
                            <label
                              key={role}
                              className={`cr-choice-chip cr-choice-chip--checkbox ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() =>
                                  updateField('jobRoles', toggleArrayItem(form.jobRoles, role))
                                }
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{role}</span>
                            </label>
                          )
                        })}
                      </div>
                      {form.jobRoles.includes('Other') && (
                        <input
                          type="text"
                          value={form.otherJobRole}
                          onChange={(e) => updateField('otherJobRole', e.target.value)}
                          placeholder="Specify other role (optional)"
                          style={{ marginTop: '8px' }}
                        />
                      )}
                      {errors.jobRoles && <span className="cr-error-text">{errors.jobRoles}</span>}
                    </div>

                    <div id="field-preferredLocations" className="cc-field">
                      <label>
                        16. Preferred Work Location <span className="cr-req">*</span>
                      </label>
                      <div className="cr-chip-grid">
                        {WORK_LOCATION_OPTIONS.map((loc) => {
                          const selected = form.preferredLocations.includes(loc)
                          return (
                            <label
                              key={loc}
                              className={`cr-choice-chip cr-choice-chip--checkbox ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() =>
                                  updateField(
                                    'preferredLocations',
                                    toggleArrayItem(form.preferredLocations, loc)
                                  )
                                }
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{loc}</span>
                            </label>
                          )
                        })}
                      </div>
                      {errors.preferredLocations && (
                        <span className="cr-error-text">{errors.preferredLocations}</span>
                      )}
                    </div>

                    <div className="cc-form-row">
                      <div id="field-willingToRelocate" className="cc-field">
                        <label>
                          17. Willing to relocate? <span className="cr-req">*</span>
                        </label>
                        <div className="cr-chip-grid" role="radiogroup" aria-label="Willing to relocate">
                          {RELOCATE_OPTIONS.map((opt) => {
                            const selected = form.willingToRelocate === opt
                            return (
                              <label
                                key={opt}
                                className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="willingToRelocate"
                                  value={opt}
                                  checked={selected}
                                  onChange={() => updateField('willingToRelocate', opt)}
                                />
                                <span className="cr-choice-dot">
                                  {selected && <Icon icon="lucide:check" width={10} />}
                                </span>
                                <span>{opt}</span>
                              </label>
                            )
                          })}
                        </div>
                        {errors.willingToRelocate && (
                          <span className="cr-error-text">{errors.willingToRelocate}</span>
                        )}
                      </div>

                      <div className="cc-field">
                        <label htmlFor="preferredSalary">18. Preferred Salary (Monthly)</label>
                        <input
                          id="preferredSalary"
                          type="text"
                          value={form.preferredSalary}
                          onChange={(e) => updateField('preferredSalary', e.target.value)}
                          placeholder="e.g. ₹12,000 – ₹18,000 (Optional)"
                        />
                      </div>
                    </div>

                    <div id="field-preferredJobTypes" className="cc-field">
                      <label>
                        19. Preferred Job Type <span className="cr-req">*</span>
                      </label>
                      <div className="cr-chip-grid">
                        {JOB_TYPE_OPTIONS.map((jt) => {
                          const selected = form.preferredJobTypes.includes(jt)
                          return (
                            <label
                              key={jt}
                              className={`cr-choice-chip cr-choice-chip--checkbox ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() =>
                                  updateField(
                                    'preferredJobTypes',
                                    toggleArrayItem(form.preferredJobTypes, jt)
                                  )
                                }
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{jt}</span>
                            </label>
                          )
                        })}
                      </div>
                      {errors.preferredJobTypes && (
                        <span className="cr-error-text">{errors.preferredJobTypes}</span>
                      )}
                    </div>

                    <div className="cc-field">
                      <label>20. Preferred Shift</label>
                      <div className="cr-chip-grid" role="radiogroup" aria-label="Preferred Shift">
                        {SHIFT_OPTIONS.map((sh) => {
                          const selected = form.preferredShift === sh
                          return (
                            <label
                              key={sh}
                              className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="preferredShift"
                                value={sh}
                                checked={selected}
                                onChange={() => updateField('preferredShift', sh)}
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{sh}</span>
                            </label>
                          )
                        })}
                      </div>
                    </div>
                  </section>

                  {/* SECTION 4: EXPERIENCE & SKILLS */}
                  <section id="sec-experience" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 04</span>
                        <h2 className="cr-section-title">Experience &amp; Skills</h2>
                        <p className="cr-section-sub">
                          Tell us about your work history, skills, and availability to join.
                        </p>
                      </div>
                    </div>

                    <div id="field-workExperience" className="cc-field">
                      <label>
                        21. Work Experience <span className="cr-req">*</span>
                      </label>
                      <div className="cr-chip-grid" role="radiogroup" aria-label="Work Experience">
                        {EXPERIENCE_OPTIONS.map((exp) => {
                          const selected = form.workExperience === exp
                          return (
                            <label
                              key={exp}
                              className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="workExperience"
                                value={exp}
                                checked={selected}
                                onChange={() => updateField('workExperience', exp)}
                              />
                              <span className="cr-choice-dot">
                                {selected && <Icon icon="lucide:check" width={10} />}
                              </span>
                              <span>{exp}</span>
                            </label>
                          )
                        })}
                      </div>
                      {errors.workExperience && (
                        <span className="cr-error-text">{errors.workExperience}</span>
                      )}
                    </div>

                    <div className="cc-form-row">
                      <div className="cc-field">
                        <label htmlFor="previousCompany">22. Previous Company Name</label>
                        <input
                          id="previousCompany"
                          type="text"
                          value={form.previousCompany}
                          onChange={(e) => updateField('previousCompany', e.target.value)}
                          placeholder="Optional (leave blank if fresher)"
                        />
                      </div>

                      <div className="cc-field">
                        <label htmlFor="previousDesignation">23. Previous Job Designation</label>
                        <input
                          id="previousDesignation"
                          type="text"
                          value={form.previousDesignation}
                          onChange={(e) => updateField('previousDesignation', e.target.value)}
                          placeholder="Optional role title"
                        />
                      </div>
                    </div>

                    <div className="cc-field">
                      <label htmlFor="skillsDetails">24. Skills / Work Experience Details</label>
                      <textarea
                        id="skillsDetails"
                        rows={3}
                        value={form.skillsDetails}
                        onChange={(e) => updateField('skillsDetails', e.target.value)}
                        placeholder="Optional details: machine operation, MS Excel, driving licence class, patient support, housekeeping tools, etc."
                      />
                    </div>

                    <div className="cc-form-row">
                      <div className="cc-field">
                        <label>25. Are you currently employed?</label>
                        <div className="cr-chip-grid" role="radiogroup" aria-label="Currently employed">
                          {(['Yes', 'No'] as const).map((ans) => {
                            const selected = form.currentlyEmployed === ans
                            return (
                              <label
                                key={ans}
                                className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="currentlyEmployed"
                                  value={ans}
                                  checked={selected}
                                  onChange={() => updateField('currentlyEmployed', ans)}
                                />
                                <span className="cr-choice-dot">
                                  {selected && <Icon icon="lucide:check" width={10} />}
                                </span>
                                <span>{ans}</span>
                              </label>
                            )
                          })}
                        </div>
                      </div>

                      <div id="field-expectedJoiningTime" className="cc-field">
                        <label>
                          26. Expected Joining Time <span className="cr-req">*</span>
                        </label>
                        <div
                          className="cr-chip-grid"
                          role="radiogroup"
                          aria-label="Expected Joining Time"
                        >
                          {JOINING_TIME_OPTIONS.map((jt) => {
                            const selected = form.expectedJoiningTime === jt
                            return (
                              <label
                                key={jt}
                                className={`cr-choice-chip ${selected ? 'cr-choice-chip--selected' : ''}`}
                              >
                                <input
                                  type="radio"
                                  name="expectedJoiningTime"
                                  value={jt}
                                  checked={selected}
                                  onChange={() => updateField('expectedJoiningTime', jt)}
                                />
                                <span className="cr-choice-dot">
                                  {selected && <Icon icon="lucide:check" width={10} />}
                                </span>
                                <span>{jt}</span>
                              </label>
                            )
                          })}
                        </div>
                        {errors.expectedJoiningTime && (
                          <span className="cr-error-text">{errors.expectedJoiningTime}</span>
                        )}
                      </div>
                    </div>
                  </section>

                  {/* SECTION 5: DOCUMENTS */}
                  <section id="sec-documents" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 05</span>
                        <h2 className="cr-section-title">Documents</h2>
                        <p className="cr-section-sub">
                          Initial registration collects job-matching information only.
                        </p>
                      </div>
                    </div>

                    <div className="cr-safety-box">
                      <Icon icon="lucide:shield-alert" width={19} />
                      <span>
                        <strong>Privacy Protection:</strong> Please do <strong>not</strong> submit Aadhaar, PAN, bank account details, or upload identity files on this initial registration form. Relevant verification documents are requested securely only after shortlisting.
                      </span>
                    </div>

                    <div className="cc-field">
                      <label htmlFor="resumeUpload">
                        27A. Upload Resume / CV Document (PDF, DOC, DOCX · Max 5 MB)
                      </label>
                      {form.resumeFileUrl ? (
                        <div className="cr-uploaded-box">
                          <div className="cr-uploaded-meta">
                            <Icon icon="lucide:file-check-2" width={19} />
                            <div>
                              <strong>{form.resumeFileName || 'Uploaded Resume'}</strong>
                              <span>Stored securely in Cloudinary</span>
                            </div>
                          </div>
                          <div className="cr-uploaded-actions">
                            {resumeLocalPreviewUrl && (
                              <a
                                href={resumeLocalPreviewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cr-upload-link"
                              >
                                View File
                              </a>
                            )}
                            <button
                              type="button"
                              className="cr-upload-remove"
                              onClick={() => {
                                if (resumeLocalPreviewUrl) {
                                  URL.revokeObjectURL(resumeLocalPreviewUrl)
                                  setResumeLocalPreviewUrl('')
                                }
                                setForm((prev) => ({
                                  ...prev,
                                  resumeFileUrl: '',
                                  resumeFileName: '',
                                  resumeCloudinaryId: '',
                                }))
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ) : (
                        <label
                          htmlFor="resumeUpload"
                          className={`cr-upload-drop ${uploadingResume ? 'cr-upload-drop--busy' : ''}`}
                        >
                          <input
                            id="resumeUpload"
                            type="file"
                            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            disabled={uploadingResume}
                            onChange={(e) => {
                              const picked = e.target.files?.[0]
                              e.target.value = ''
                              handleResumeChange(picked)
                            }}
                          />
                          <Icon icon="lucide:upload-cloud" width={22} />
                          <div>
                            <strong>
                              {uploadingResume
                                ? 'Uploading resume to Cloudinary…'
                                : 'Click to upload Resume / CV (Optional)'}
                            </strong>
                            <span>PDF, DOC, or DOCX up to 5 MB</span>
                          </div>
                        </label>
                      )}
                      {resumeError && <span className="cr-error-text">{resumeError}</span>}
                    </div>

                    <div
                      id="field-resumeLink"
                      className={`cc-field ${errors.resumeLink ? 'cr-field--error' : ''}`}
                    >
                      <label htmlFor="resumeLink">27B. Or Share Resume / CV Link (Optional)</label>
                      <input
                        id="resumeLink"
                        type="url"
                        value={form.resumeLink}
                        onChange={(e) => updateField('resumeLink', e.target.value)}
                        placeholder="https://drive.google.com/... (Optional)"
                      />
                      <span className="cr-hint">
                        Optional: Share a Drive or CV link you control, with access limited to our recruitment team.
                      </span>
                      {errors.resumeLink && (
                        <span className="cr-error-text">{errors.resumeLink}</span>
                      )}
                    </div>
                  </section>

                  {/* SECTION 6: CONSENT & DECLARATION */}
                  <section id="sec-consent" className="cr-section-card">
                    <div className="cr-section-head">
                      <div>
                        <span className="cr-section-badge">Section 06</span>
                        <h2 className="cr-section-title">Privacy Notice, Consent &amp; Declaration</h2>
                        <p className="cr-section-sub">
                          Please review the notice and tick each declaration before submitting.
                        </p>
                      </div>
                    </div>

                    <div className="cr-privacy-box">
                      <h4>
                        <Icon icon="lucide:lock" width={15} />
                        <span>Privacy Notice</span>
                      </h4>
                      {PRIVACY_NOTICE_PARAGRAPHS.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    <div className="cr-consent-list">
                      {CONSENT_ITEMS.map((item) => {
                        const checked = Boolean(form[item.key])
                        const hasError = Boolean(errors[item.key])
                        return (
                          <div key={item.key} id={`field-${item.key}`}>
                            <label
                              className={`cr-consent-item ${checked ? 'cr-consent-item--checked' : ''} ${hasError ? 'cr-consent-item--error' : ''}`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => updateField(item.key, e.target.checked)}
                              />
                              <span>
                                {item.text} <strong className="cr-req">*</strong>
                              </span>
                            </label>
                            {hasError && (
                              <span className="cr-error-text" style={{ display: 'block', marginTop: 4 }}>
                                {errors[item.key]}
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    <div className="cc-field">
                      <label htmlFor="dataRightsNote">
                        Correction / Consent Withdrawal / Deletion Note (Optional)
                      </label>
                      <textarea
                        id="dataRightsNote"
                        rows={2}
                        value={form.dataRightsNote}
                        onChange={(e) => updateField('dataRightsNote', e.target.value)}
                        placeholder={`Optional: Note any data correction preference or call/contact timing note. You can also request correction, withdrawal, or deletion anytime via ${CAREERS_HELPDESK_PHONE_DISPLAY} or Shreerasoratna@gmail.com.`}
                      />
                    </div>
                  </section>

                  <div className="cr-submit-bar">
                    <div className="cr-submit-copy">
                      <strong>Ready to Register?</strong>
                      <span>
                        {requiredChecksCompleted} of {requiredTotal} required checks completed · Free registration
                      </span>
                    </div>
                    <button
                      type="submit"
                      className="btn-clean-lime"
                      disabled={submitting}
                    >
                      <span>{submitting ? 'Submitting Registration…' : 'Submit Job Seeker Registration'}</span>
                      <Icon icon="lucide:arrow-right" width={16} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Right Column: Sticky Compliance & Helpdesk Guidance */}
          <aside className="cr-aside">
            <div className="cr-aside-card">
              <h3>
                <Icon icon="lucide:badge-check" width={18} />
                <span>Fair &amp; Free Registration</span>
              </h3>
              <p>
                SHREE RaSo RATNA does not charge job seekers to register. Vacancies depend on qualifications, experience, location preferences, and active client requirements.
              </p>
              <ul className="cr-aside-list">
                <li>
                  <Icon icon="lucide:check" width={14} />
                  <span>Personal data access restricted strictly to authorized recruitment personnel.</span>
                </li>
                <li>
                  <Icon icon="lucide:check" width={14} />
                  <span>Candidate profiles shared only for relevant recruitment opportunities.</span>
                </li>
                <li>
                  <Icon icon="lucide:check" width={14} />
                  <span>No Aadhaar, PAN, or bank details required at initial registration.</span>
                </li>
              </ul>
            </div>

            <div className="cr-aside-card">
              <h3>
                <Icon icon="lucide:file-check-2" width={18} />
                <span>Documents After Shortlisting</span>
              </h3>
              <p>
                Once shortlisted for a verified role, our coordination team may securely request:
              </p>
              <ul className="cr-aside-list">
                {LATER_STAGE_DOCUMENTS.map((docItem, idx) => (
                  <li key={idx}>
                    <Icon icon="lucide:arrow-right" width={13} />
                    <span>{docItem}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cr-aside-card cr-aside-card--dark">
              <h3>
                <Icon icon="lucide:headphones" width={18} />
                <span>Need Registration Help?</span>
              </h3>
              <p>
                Request correction, withdraw consent, ask for deletion, or get assistance completing your registration:
              </p>
              <div className="cr-aside-links">
                <a href={`tel:+${CAREERS_HELPDESK_PHONE_DIGITS}`} className="cph-contact-btn">
                  <div>
                    <span>Call Helpdesk</span>
                    <strong>{CAREERS_HELPDESK_PHONE_DISPLAY}</strong>
                  </div>
                  <Icon icon="lucide:phone" width={16} />
                </a>
                <a
                  href={`https://wa.me/${CAREERS_HELPDESK_PHONE_DIGITS}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cph-contact-btn"
                >
                  <div>
                    <span>WhatsApp Desk</span>
                    <strong>Message {CAREERS_HELPDESK_PHONE_DISPLAY}</strong>
                  </div>
                  <Icon icon="mdi:whatsapp" width={18} />
                </a>
                <a href="mailto:Shreerasoratna@gmail.com" className="cph-contact-btn">
                  <div>
                    <span>Privacy &amp; Recruitment Email</span>
                    <strong>Shreerasoratna@gmail.com</strong>
                  </div>
                  <Icon icon="lucide:mail" width={16} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
