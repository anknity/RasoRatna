export const QUALIFICATION_OPTIONS = [
  '10th Pass',
  '12th Pass',
  'ITI',
  'Diploma',
  'Graduate',
  'Post Graduate',
  'Other',
] as const

export const GENDER_OPTIONS = [
  'Male',
  'Female',
  'Other',
  'Prefer not to say',
] as const

export const JOB_ROLE_OPTIONS = [
  'Factory / Industrial Worker',
  'Construction Worker',
  'Security Guard',
  'Hospital Staff',
  'Office Staff',
  'Data Entry Operator',
  'Delivery Staff',
  'Driver',
  'Electrician',
  'Plumber',
  'Technician',
  'Housekeeping',
  'Labour / Helper',
  'Supervisor',
  'Sales / Marketing',
  'Other',
] as const

export const WORK_LOCATION_OPTIONS = [
  'Patna',
  'Bihar (Anywhere)',
  'Jharkhand',
  'Other State',
  'Anywhere in India',
] as const

export const RELOCATE_OPTIONS = [
  'Yes',
  'No',
  'Depends on salary and accommodation',
] as const

export const JOB_TYPE_OPTIONS = [
  'Full Time',
  'Part Time',
  'Contract',
  'Temporary',
  'Apprenticeship',
] as const

export const SHIFT_OPTIONS = [
  'Day Shift',
  'Night Shift',
  'Rotational Shift',
  'Any Shift',
] as const

export const EXPERIENCE_OPTIONS = [
  'Fresher',
  'Less than 1 Year',
  '1–2 Years',
  '3–5 Years',
  'More than 5 Years',
] as const

export const JOINING_TIME_OPTIONS = [
  'Immediately',
  'Within 7 Days',
  'Within 15 Days',
  'Within 30 Days',
] as const

export const CANDIDATE_STATUS_VALUES = [
  'Registered',
  'Contacted',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Not Selected',
  'Withdrawn',
] as const

export type CandidateStatus = (typeof CANDIDATE_STATUS_VALUES)[number]

export const CAREERS_SECTIONS = [
  { id: 'sec-personal', step: '01', label: 'Personal Info' },
  { id: 'sec-education', step: '02', label: 'Education' },
  { id: 'sec-preference', step: '03', label: 'Job Preference' },
  { id: 'sec-experience', step: '04', label: 'Experience' },
  { id: 'sec-documents', step: '05', label: 'Documents' },
  { id: 'sec-consent', step: '06', label: 'Consent' },
] as const

export const PRIVACY_NOTICE_PARAGRAPHS = [
  "SHREE RaSo RATNA collects the information submitted through this registration form for recruitment, job matching and employment-related communication. Access to candidate information will be limited to authorized personnel. Candidate profiles may be shared with prospective employers where relevant to a recruitment opportunity, subject to the information provided in this notice, the candidate's consent where required, and applicable law.",
  'Candidates may request correction of their information, withdraw their consent or request deletion by contacting SHREE RaSo RATNA using the contact details published with this form. Please do not submit Aadhaar, PAN, bank details or other sensitive documents through the initial registration form. Registration is free and does not guarantee employment.',
] as const

export const CONSENT_ITEMS = [
  {
    key: 'consentAccurate',
    text: 'I confirm that the information I have provided is accurate to the best of my knowledge.',
  },
  {
    key: 'consentContact',
    text: 'I voluntarily agree that SHREE RaSo RATNA may contact me by phone, SMS or WhatsApp about relevant vacancies, recruitment, interviews and employment-related updates, based on my qualifications and preferences.',
  },
  {
    key: 'consentNoGuarantee',
    text: 'I understand that registration does not guarantee employment.',
  },
  {
    key: 'consentShareEmployer',
    text: 'I understand that my profile may be shared with prospective employers for relevant recruitment purposes, subject to the privacy notice and applicable requirements.',
  },
] as const

export const LATER_STAGE_DOCUMENTS = [
  'Resume / CV and recent photograph, if genuinely required for the role.',
  'Educational certificates and marksheets relevant to the job.',
  'ITI, diploma, degree, trade or professional certificates relevant to the role.',
  'Experience or relieving certificate, where applicable.',
  'Identity and address proof only where required for verification or onboarding, using a secure process.',
  'PAN and bank details only when genuinely required for payroll, tax or statutory onboarding.',
  'Police verification or other checks only where legally or contractually required for the role.',
] as const
