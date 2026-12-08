import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { submitClientInquiry } from '../services/inquiriesService'
import './Footer.css'

export default function Footer() {
  const [quickEmail, setQuickEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleQuickInquiry = async (e: FormEvent) => {
    e.preventDefault()
    if (!quickEmail.trim()) return
    setSaving(true)
    try {
      await submitClientInquiry({
        source: 'footer-quick',
        email: quickEmail.trim(),
        notes: 'Requested workforce scope & deployment quotation via Footer quick connect.',
      })
      setSubscribed(true)
      setQuickEmail('')
    } catch {
      const subject = encodeURIComponent('Staffing Inquiry — SHREE RaSo RATNA')
      const body = encodeURIComponent(
        `Hello SHREE RaSo RATNA team,\n\nPlease share your staffing services brochure and discuss our manpower requirements.\nReply email: ${quickEmail}`
      )
      window.location.href = `mailto:Shreerasoratna@gmail.com?subject=${subject}&body=${body}`
      setSubscribed(true)
      setQuickEmail('')
    } finally {
      setSaving(false)
    }
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__card">
          {/* Upper Row: Tag + Direct Staffing Inquiry */}
          <div className="site-footer__top">
            <div className="site-footer__info-col">
              <span className="site-footer__pill">UDYAM-JH20-0143778</span>
              <p className="site-footer__address">
                Registered Micro Enterprise (Ministry of MSME, Govt. of India)
                <br />
                C1, Motil Apartment, Kanke Road, Gandhinagar, Ranchi – 834008 · Serving Patna &amp; Ranchi
              </p>
              <div className="site-footer__contact-row">
                <a href="tel:+919870418329">+91-9870418329</a>
                <span>·</span>
                <a href="mailto:Shreerasoratna@gmail.com">Shreerasoratna@gmail.com</a>
              </div>
            </div>

            <div className="site-footer__form-col">
              <h3 className="site-footer__heading">
                Share your email to receive our workforce scope &amp; deployment quotation.
              </h3>
              <form className="site-footer__input-row" onSubmit={handleQuickInquiry}>
                <input
                  type="email"
                  required
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder={subscribed ? 'Saved! Our coordinator will reply soon' : 'Work email address'}
                  className="site-footer__input"
                />
                <button type="submit" className="site-footer__submit" disabled={saving}>
                  <span>{saving ? 'Saving…' : 'Connect'}</span>
                  <Icon icon="lucide:arrow-right" width={14} />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="site-footer__bottom">
            <p className="site-footer__copy">
              © {new Date().getFullYear()} SHREE RaSo RATNA. All rights reserved.
            </p>

            <Link to="/" className="site-footer__brand">
              <img
                src="/images/logo.png"
                alt="SHREE RaSo RATNA Logo"
                className="site-footer__logo"
              />
              <span>SHREE RaSo RATNA</span>
            </Link>

            <div className="site-footer__links">
              <Link to="/services">Services</Link>
              <Link to="/sectors">Sectors</Link>
              <Link to="/about">About</Link>
              <Link to="/careers">Careers</Link>
              <a
                href="https://wa.me/919870418329"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <p className="site-footer__disclaimer">
            Services subject to agreed written scope, client requirements, and applicable statutory compliance.
          </p>
        </div>
      </div>
    </footer>
  )
}
