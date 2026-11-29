import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './Hero.css'

export default function Hero() {
  const [contactInput, setContactInput] = useState('')

  const handleQuickQuote = (e: FormEvent) => {
    e.preventDefault()
    const detail = contactInput.trim() || 'Requested staffing brochure'
    const subject = encodeURIComponent('Quick Staffing Inquiry — SHREE RaSo RATNA')
    const body = encodeURIComponent(
      `Hello SHREE RaSo RATNA,\n\nPlease get in touch regarding our manpower requirements.\nContact Email / Phone: ${detail}`
    )
    window.location.href = `mailto:Shreerasoratna@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="home" className="hero-bento">
      <div className="container hero-bento__grid">
        {/* Left Card — Brand Lime Card */}
        <motion.div
          className="hero-lime-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="hero-lime-card__stamp">
            <img src="/images/logo.png" alt="SHREE RaSo RATNA" className="stamp-logo" />
            <span>UDYAM-JH20-0143778</span>
          </div>

          <h1 className="hero-lime-card__title">
            Skilled{' '}
            <span className="hero-inline-circle" aria-hidden="true">
              <Icon icon="lucide:arrow-up-right" width={18} />
            </span>{' '}
            Workforce &amp; <br />
            <span className="hero-underline">Staffing</span> Support <br />
            Across Bihar &amp; Jharkhand.
          </h1>

          <div className="hero-lime-card__bottom">
            <form className="hero-quick-bar" onSubmit={handleQuickQuote}>
              <input
                type="text"
                value={contactInput}
                onChange={(e) => setContactInput(e.target.value)}
                placeholder="Enter your email or phone"
                className="hero-quick-bar__input"
              />
              <button type="submit" className="hero-quick-bar__btn">
                <span>Get Quote</span>
                <Icon icon="lucide:arrow-right" width={15} />
              </button>
            </form>

            <div className="hero-members-strip">
              <div className="hero-avatars">
                <img src="/images/leader-md.jpg" alt="Ravi Ranjan — Founder" />
                <img src="/images/leader-ceo.jpg" alt="Ankit Kumar — CEO" />
                <img src="/images/leader-cfo.jpg" alt="Rajiv Kumar Ranjan — CFO & BDO" />
                <img src="/images/leader-coo.jpg" alt="Sonam Sinha — COO" />
              </div>
              <p className="hero-members-caption">
                MSME registered manpower &amp; coordination across Ranchi &amp; Patna
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Card — Visual Workforce Showcase */}
        <motion.div
          className="hero-media-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <img
            src="/images/hero-team.jpg"
            alt="SHREE RaSo RATNA Workforce Leadership"
            className="hero-media-card__img"
          />

          {/* Top Left Floating Leadership Card */}
          <Link to="/about#leadership" className="hero-float-leaders">
            <img src="/images/leader-md.jpg" alt="Ravi Ranjan" />
            <div>
              <strong>Our Leaders</strong>
              <span>Meet The Team</span>
            </div>
            <span className="hero-float-leaders__arrow">
              <Icon icon="lucide:arrow-up-right" width={15} />
            </span>
          </Link>

          {/* Top Right Verification Icon */}
          <div className="hero-float-shield" title="Ministry of MSME Registered">
            <Icon icon="lucide:shield-check" width={18} />
          </div>

          {/* Floating Service Pills */}
          <div className="hero-float-tag hero-float-tag--lime">
            <span className="tag-dot tag-dot--green" />
            <span>Contingent &amp; Permanent</span>
          </div>

          <div className="hero-float-tag hero-float-tag--white">
            <span className="tag-dot tag-dot--dark" />
            <span>Managed Site Coordination</span>
          </div>

          {/* Bottom Right Company Credential Card */}
          <div className="hero-float-summary">
            <div className="summary-top">
              <div className="summary-icons">
                <img src="/images/logo.png" alt="Logo" className="summary-logo" />
                <span className="summary-chip">MSME</span>
              </div>
              <div className="summary-badges">
                <span className="sb-lime">Ranchi</span>
                <span className="sb-dark">Patna</span>
              </div>
            </div>
            <p className="summary-text">
              Reliable manpower sourcing, screening &amp; site coordination with clear written terms.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
