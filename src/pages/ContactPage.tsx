import { useState, FormEvent } from 'react'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import { submitClientInquiry } from '../services/inquiriesService'
import '../components/Contact.css'
import './Pages.css'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    engagementModel: 'Contingent / Temporary Staffing',
    sector: 'Healthcare & Hospitals',
    location: 'Patna, Bihar',
    headcount: '10 to 25 Staff',
    shiftPattern: 'General Day Shift (8-9 hrs)',
    timeline: 'Within 1 to 2 Weeks',
    notes: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [inquiryId, setInquiryId] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errorMsg) setErrorMsg('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMsg('')
    try {
      const res = await submitClientInquiry({
        source: 'contact-page',
        ...formData,
      })
      setInquiryId(res.inquiryId)
      setSubmitted(true)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit inquiry right now.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `Staffing Requirement - ${formData.companyName || 'New Client'} (${formData.engagementModel})`
    )
    const body = encodeURIComponent(
      `Inquiry ID: ${inquiryId || 'Draft'}\n` +
        `Company Name: ${formData.companyName}\n` +
        `Contact Person: ${formData.contactPerson}\n` +
        `Phone: ${formData.phone}\n` +
        `Email: ${formData.email}\n` +
        `Engagement Model: ${formData.engagementModel}\n` +
        `Sector: ${formData.sector}\n` +
        `Target Location: ${formData.location}\n` +
        `Required Headcount: ${formData.headcount}\n` +
        `Shift Pattern: ${formData.shiftPattern}\n` +
        `Deployment Timeline: ${formData.timeline}\n\n` +
        `Requirements:\n${formData.notes}\n`
    )
    window.open(`mailto:Shreerasoratna@gmail.com?subject=${subject}&body=${body}`, '_blank')
  }

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello SHREE RaSo RATNA, I would like to discuss a manpower requirement (${formData.engagementModel}) for ${formData.companyName || 'our organization'} in ${formData.location}.`
    )
    window.open(`https://wa.me/919870418329?text=${text}`, '_blank')
  }

  return (
    <div className="subpage">
      <PageHeader
        variant="contact"
        badge="Direct Operations Desk"
        title="Discuss Your"
        highlight="Staffing Needs"
        subtitle="Connect with our coordination desk in Ranchi & Patna to review roles, headcounts, and deployment schedules."
        breadcrumbs={[{ label: 'Contact' }]}
        visual={
          <div className="cph-card cph-card--dark">
            <div className="cph-card__head">
              <span className="cph-card__title">Quick Connect</span>
              <span className="cph-pill cph-pill--lime">Mon–Sat · 8 AM–8 PM</span>
            </div>
            <div className="cph-contact-links">
              <a href="tel:+919870418329" className="cph-contact-btn">
                <div>
                  <span>Call Directly</span>
                  <strong>+91-9870418329</strong>
                </div>
                <Icon icon="lucide:phone" width={17} />
              </a>

              <button type="button" onClick={handleWhatsAppDirect} className="cph-contact-btn">
                <div>
                  <span>WhatsApp Desk</span>
                  <strong>Message +91-9870418329</strong>
                </div>
                <Icon icon="mdi:whatsapp" width={19} />
              </button>

              <a href="mailto:Shreerasoratna@gmail.com" className="cph-contact-btn">
                <div>
                  <span>Official Email</span>
                  <strong>Shreerasoratna@gmail.com</strong>
                </div>
                <Icon icon="lucide:mail" width={17} />
              </a>
            </div>
          </div>
        }
      />

      <section className="sub-sec">
        <div className="container">
          <div className="contact-clean__grid">
            {/* Left Info */}
            <div className="contact-clean__info">
              <div>
                <h2 className="contact-clean__title" style={{ marginTop: 0 }}>
                  Enterprise Contact Details
                </h2>
                <p className="contact-clean__desc">
                  Reach out directly via phone, WhatsApp, or email. Scope and commercial terms are confirmed in writing before work starts.
                </p>

              <div className="contact-clean__cards">
                <a href="tel:+919870418329" className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:phone" width={16} />
                  </span>
                  <div>
                    <span>Phone &amp; Coordination Desk</span>
                    <strong>+91-9870418329</strong>
                  </div>
                </a>

                <a href="mailto:Shreerasoratna@gmail.com" className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:mail" width={16} />
                  </span>
                  <div>
                    <span>Official Email</span>
                    <strong>Shreerasoratna@gmail.com</strong>
                  </div>
                </a>

                <div className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:building-2" width={16} />
                  </span>
                  <div>
                    <span>Operational Focus</span>
                    <strong>Patna, Bihar &amp; Ranchi</strong>
                  </div>
                </div>

                <div className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:badge-check" width={16} />
                  </span>
                  <div>
                    <span>MSME Registration</span>
                    <strong>UDYAM-JH20-0143778</strong>
                  </div>
                </div>

                <div className="cc-detail-card cc-detail-card--full">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:map-pin" width={16} />
                  </span>
                  <div>
                    <span>Registered Office</span>
                    <strong>C1, Motil Apartment, Kanke Road, Gandhinagar, Ranchi, Jharkhand – 834008</strong>
                  </div>
                </div>
              </div>
              </div>

              <div className="contact-clean__actions">
                <button type="button" onClick={handleWhatsAppDirect} className="btn-clean-primary">
                  <Icon icon="mdi:whatsapp" width={18} />
                  <span>Chat on WhatsApp</span>
                </button>
                <a href="tel:+919870418329" className="btn-clean-outline">
                  <Icon icon="lucide:phone-call" width={16} />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>

            {/* Right Requirement Form */}
            <div className="contact-clean__form-card">
              {submitted ? (
                <div className="cc-success">
                  <Icon icon="lucide:check-circle-2" width={42} />
                  <h3>Requirement Saved!</h3>
                  <p>
                    Reference ID: <strong>{inquiryId}</strong>. Our operations desk will review your staffing details and reach out shortly.
                  </p>
                  <div className="sub-cta__btns">
                    <button type="button" onClick={handleWhatsAppDirect} className="btn-clean-primary">
                      <Icon icon="mdi:whatsapp" width={16} />
                      <span>Follow up on WhatsApp</span>
                    </button>
                    <button type="button" onClick={handleEmailFallback} className="btn-clean-outline">
                      <Icon icon="lucide:mail" width={16} />
                      <span>Send Email Copy</span>
                    </button>
                    <button type="button" onClick={() => setSubmitted(false)} className="btn-clean-outline">
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="cc-form">
                  {errorMsg && (
                    <div
                      role="alert"
                      style={{
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        color: '#991b1b',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                      }}
                    >
                      {errorMsg}
                    </div>
                  )}
                  <div className="cc-form-row">
                    <div className="cc-field">
                      <label htmlFor="companyName">Company Name *</label>
                      <input
                        id="companyName"
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Hospital / Office / Warehouse"
                      />
                    </div>
                    <div className="cc-field">
                      <label htmlFor="contactPerson">Contact Person *</label>
                      <input
                        id="contactPerson"
                        type="text"
                        name="contactPerson"
                        required
                        value={formData.contactPerson}
                        onChange={handleChange}
                        placeholder="Name & designation"
                      />
                    </div>
                  </div>

                  <div className="cc-form-row">
                    <div className="cc-field">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-XXXXXXXXXX"
                      />
                    </div>
                    <div className="cc-field">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                      />
                    </div>
                  </div>

                  <div className="cc-form-row">
                    <div className="cc-field">
                      <label htmlFor="engagementModel">Engagement Model</label>
                      <select
                        id="engagementModel"
                        name="engagementModel"
                        value={formData.engagementModel}
                        onChange={handleChange}
                      >
                        <option>Contingent / Temporary Staffing</option>
                        <option>Permanent / Direct Recruitment</option>
                        <option>Managed Workforce Coordination</option>
                        <option>Seasonal / Bulk Hiring Ramp-Up</option>
                        <option>Facility Management Subcontracting</option>
                      </select>
                    </div>
                    <div className="cc-field">
                      <label htmlFor="sector">Industry Sector</label>
                      <select id="sector" name="sector" value={formData.sector} onChange={handleChange}>
                        <option>Healthcare &amp; Hospitals</option>
                        <option>Corporate Offices &amp; IT/ITES</option>
                        <option>Retail, E-commerce &amp; FMCG</option>
                        <option>Logistics &amp; Warehousing</option>
                        <option>Manufacturing &amp; Industrial</option>
                        <option>Educational Institutions</option>
                        <option>Construction &amp; Engineering</option>
                        <option>Facilities Management Partners</option>
                      </select>
                    </div>
                  </div>

                  <div className="cc-form-row">
                    <div className="cc-field">
                      <label htmlFor="location">Deployment City</label>
                      <select id="location" name="location" value={formData.location} onChange={handleChange}>
                        <option>Patna, Bihar</option>
                        <option>Ranchi, Jharkhand</option>
                        <option>Jamshedpur / Dhanbad / Bokaro</option>
                        <option>Other Bihar / Jharkhand Location</option>
                      </select>
                    </div>
                    <div className="cc-field">
                      <label htmlFor="headcount">Headcount</label>
                      <select id="headcount" name="headcount" value={formData.headcount} onChange={handleChange}>
                        <option>2 to 5 Personnel</option>
                        <option>5 to 10 Personnel</option>
                        <option>10 to 25 Staff</option>
                        <option>25 to 50 Personnel</option>
                        <option>50+ Personnel</option>
                      </select>
                    </div>
                  </div>

                  <div className="cc-form-row">
                    <div className="cc-field">
                      <label htmlFor="shiftPattern">Shift Pattern</label>
                      <select
                        id="shiftPattern"
                        name="shiftPattern"
                        value={formData.shiftPattern}
                        onChange={handleChange}
                      >
                        <option>General Day Shift (8-9 hrs)</option>
                        <option>2 Shifts (Morning / Evening)</option>
                        <option>24/7 Coverage (3 Rotational Shifts)</option>
                        <option>Custom Shift Schedule</option>
                      </select>
                    </div>
                    <div className="cc-field">
                      <label htmlFor="timeline">Timeline</label>
                      <select id="timeline" name="timeline" value={formData.timeline} onChange={handleChange}>
                        <option>Immediate (3–5 Days)</option>
                        <option>Within 1 to 2 Weeks</option>
                        <option>Within 1 Month</option>
                        <option>Planning Phase</option>
                      </select>
                    </div>
                  </div>

                  <div className="cc-field">
                    <label htmlFor="notes">Role &amp; Scope Notes</label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Describe specific roles, shift timings, and site requirements…"
                    />
                  </div>

                  <button type="submit" className="btn-clean-lime cc-submit" disabled={submitting}>
                    <span>{submitting ? 'Saving Requirement…' : 'Send Staffing Requirement'}</span>
                    <Icon icon="lucide:arrow-right" width={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
