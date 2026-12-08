export interface ClientInquiryPayload {
  source: 'home-contact' | 'contact-page' | 'footer-quick'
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
}

export interface InquirySubmitResult {
  inquiryId: string
  status: string
}

function getApiBase(): string {
  const viteEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  return (viteEnv?.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '')
}

export async function submitClientInquiry(
  payload: ClientInquiryPayload
): Promise<InquirySubmitResult> {
  const res = await fetch(`${getApiBase()}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data?.message || `Failed to save inquiry (HTTP ${res.status}).`)
  }
  return {
    inquiryId: String(data.inquiryId || `INQ-${Date.now().toString(36).toUpperCase()}`),
    status: String(data.status || 'New'),
  }
}
