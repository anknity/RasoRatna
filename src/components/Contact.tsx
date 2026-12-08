import { useState, FormEvent } from 'react'
import { Icon } from '@iconify/react'
import { serviceOptionsList } from '../data/workforceData'
import { submitClientInquiry } from '../services/inquiriesService'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    org: '',
    phone: '',
    location: 'Patna, Bihar',
    service: '',
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [inquiryId, setInquiryId] = useState('')
  const [errMsg, setErrMsg] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errMsg) setErrMsg('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setErrMsg('')
    try {
      const res = await submitClientInquiry({
        source: 'home-contact',
        contactPerson: form.name,
        companyName: form.org,
        phone: form.phone,
        location: form.location,
        sector: form.service,
        notes: form.message,
      })
      setInquiryId(res.inquiryId)
      setSent(true)
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Could not send inquiry right now.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="contact-clean">
      <div className="container">
        <div className="contact-clean__grid">
          {/* Left: Verified Company Details */}
          <div className="contact-clean__info">
            <div>
              <span className="pill-tag pill-tag--lime">Direct Operations Desk</span>
              <h2 className="contact-clean__title">
                Let’s Discuss Your Staffing Requirements
              </h2>
              <p className="contact-clean__desc">
                Share your roles, headcount, and location. Written commercial terms and scope are confirmed before any deployment begins.
              </p>

              <div className="contact-clean__cards">
                <a href="tel:+919870418329" className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:phone" width={16} />
                  </span>
                  <div>
                    <span>Phone / WhatsApp</span>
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
                    <Icon icon="lucide:badge-check" width={16} />
                  </span>
                  <div>
                    <span>Udyam Registration</span>
                    <strong>UDYAM-JH20-0143778</strong>
                  </div>
                </div>

                <div className="cc-detail-card">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:compass" width={16} />
                  </span>
                  <div>
                    <span>Service Hubs</span>
                    <strong>Ranchi &amp; Patna, Bihar</strong>
                  </div>
                </div>

                <div className="cc-detail-card cc-detail-card--full">
                  <span className="cc-detail-icon">
                    <Icon icon="lucide:map-pin" width={16} />
                  </span>
                  <div>
                    <span>Registered Office</span>
                    <strong>C1, Motil Apartment, Kanke Road, Gandhinagar, Ranchi – 834008</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-clean__actions">
              <a
                href="https://wa.me/919870418329"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clean-primary"
              >
                <Icon icon="mdi:whatsapp" width={18} />
                <span>Chat on WhatsApp</span>
              </a>
              <a href="tel:+919870418329" className="btn-clean-outline">
                <Icon icon="lucide:phone-call" width={16} />
                <span>Call Desk</span>
              </a>
            </div>
          </div>

          {/* Right: Clean Minimalist Inquiry Form */}
          <div className="contact-clean__form-card">
            {sent ? (
              <div className="cc-success">
                <Icon icon="lucide:check-circle-2" width={42} />
                <h3>Inquiry Received!</h3>
                <p>
                  Reference ID: <strong>{inquiryId}</strong>. Our Ranchi &amp; Patna coordinator will contact you shortly.
                </p>
                <button type="button" className="btn-clean-outline" onClick={() => setSent(false)}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="cc-form" onSubmit={handleSubmit}>
                <div className="cc-form-head">
                  <h3>Quick Staffing Inquiry</h3>
                  <span>Written scope &amp; rates confirmed upfront</span>
                </div>
                {errMsg && (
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
                    {errMsg}
                  </div>
                )}

                <div className="cc-form-row">
                  <div className="cc-field">
                    <label htmlFor="c-name">Your Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      placeholder="Full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="cc-field">
                    <label htmlFor="c-org">Organisation *</label>
                    <input
                      id="c-org"
                      type="text"
                      name="org"
                      placeholder="Company / Hospital"
                      value={form.org}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="cc-form-row">
                  <div className="cc-field">
                    <label htmlFor="c-phone">Phone Number *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      name="phone"
                      placeholder="+91-XXXXXXXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="cc-field">
                    <label htmlFor="c-location">Location</label>
                    <select id="c-location" name="location" value={form.location} onChange={handleChange}>
                      <option>Patna, Bihar</option>
                      <option>Ranchi, Jharkhand</option>
                      <option>Jamshedpur / Dhanbad / Bokaro</option>
                      <option>Other Bihar / Jharkhand Location</option>
                    </select>
                  </div>
                </div>

                <div className="cc-field">
                  <label htmlFor="c-service">Service Required</label>
                  <select id="c-service" name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a workforce solution or service</option>
                    {serviceOptionsList.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cc-field">
                  <label htmlFor="c-msg">Requirements</label>
                  <textarea
                    id="c-msg"
                    name="message"
                    rows={4}
                    placeholder="Describe roles, headcount needed, and shift timings…"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-clean-lime cc-submit" disabled={sending}>
                  <span>{sending ? 'Sending Inquiry…' : 'Send Staffing Inquiry'}</span>
                  <Icon icon="lucide:arrow-right" width={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
