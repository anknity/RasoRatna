import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import TeamSection from '../components/TeamSection'
import './Pages.css'

const pillars = [
  {
    step: '01',
    title: 'Requirement-Based Staffing',
    desc: 'Site-specific role profiling, candidate screening, and shift-wise headcount allocation before day one.',
  },
  {
    step: '02',
    title: 'Practical Coordination',
    desc: 'Single point of contact managing onboarding, daily attendance checks, and fast standby replacements.',
  },
  {
    step: '03',
    title: 'Transparent Engagement',
    desc: 'Written scope, clear commercial rates, muster-verified billing, and upfront PF/ESIC/GST clarity.',
  },
]

export default function AboutPage() {
  return (
    <div className="subpage">
      <PageHeader
        variant="about"
        badge="About SHREE RaSo RATNA"
        title="Reliable Workforce"
        highlight="Partnerships"
        subtitle="A Registered Micro Enterprise under the Ministry of MSME delivering structured manpower sourcing and operational coordination across Bihar & Jharkhand."
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <Link to="/contact" className="btn-clean-primary">
            <span>Connect With Us</span>
            <Icon icon="lucide:arrow-right" width={15} />
          </Link>
        }
        visual={
          <div className="cph-card cph-card--dark">
            <div className="cph-crest">
              <img src="/images/logo.png" alt="SHREE RaSo RATNA Emblem" />
              <div>
                <h3>SHREE RaSo RATNA</h3>
                <code>UDYAM-JH20-0143778</code>
              </div>
            </div>
            <div className="cph-meta-grid">
              <div className="cph-meta-box">
                <span>Enterprise Type</span>
                <strong>Micro Enterprise (MSME)</strong>
              </div>
              <div className="cph-meta-box">
                <span>Registered Base</span>
                <strong>Ranchi, Jharkhand</strong>
              </div>
              <div className="cph-meta-box">
                <span>Active Focus</span>
                <strong>Patna, Bihar</strong>
              </div>
              <div className="cph-meta-box">
                <span>Contact</span>
                <strong>+91-9870418329</strong>
              </div>
            </div>
          </div>
        }
      />

      <section className="sub-sec">
        <div className="container clean-grid-2" style={{ alignItems: 'center', gap: '32px' }}>
          <div>
            <span className="pill-tag">Enterprise Overview</span>
            <h2 className="sub-sec__title">Built on Written Clarity &amp; Daily Oversight</h2>
            <p className="clean-card__desc" style={{ marginTop: '14px' }}>
              <strong>SHREE RaSo RATNA</strong> is registered under the Ministry of MSME, Government of India (<strong>UDYAM-JH20-0143778</strong>). Based in Ranchi, Jharkhand (C1, Motil Apartment, Kanke Road, Gandhinagar, Ranchi – 834008), we actively support and seek enterprise and facility-management partnerships across Patna, Bihar and Jharkhand.
            </p>
            <p className="clean-card__desc">
              From non-clinical hospital attendants and housekeeping teams to corporate office assistants and warehouse helpers, we build long-term client trust through verified onboarding and single-point coordination.
            </p>
          </div>

          <div className="msme-card-clean">
            <div className="msme-head">
              <img src="/images/logo.png" alt="SHREE RaSo RATNA Logo" />
              <div>
                <h4>Official Enterprise Registration</h4>
                <span>Ministry of MSME, Government of India</span>
              </div>
            </div>
            <div className="msme-grid">
              <div className="msme-cell">
                <span>Enterprise Name</span>
                <strong>SHREE RaSo RATNA</strong>
              </div>
              <div className="msme-cell">
                <span>Udyam Number</span>
                <strong>UDYAM-JH20-0143778</strong>
              </div>
              <div className="msme-cell">
                <span>Registered Office</span>
                <strong>C1, Motil Apt, Kanke Rd, Ranchi – 834008</strong>
              </div>
              <div className="msme-cell">
                <span>Service Focus</span>
                <strong>Patna, Bihar &amp; Ranchi, Jharkhand</strong>
              </div>
              <div className="msme-cell">
                <span>Phone / WhatsApp</span>
                <strong>+91-9870418329</strong>
              </div>
              <div className="msme-cell">
                <span>Email</span>
                <strong>Shreerasoratna@gmail.com</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dark-bento-box">
            <div className="dark-bento-head">
              <span className="pill-tag pill-tag--lime">Our Approach</span>
              <h2>3 Pillars of Service Delivery</h2>
              <p>Structured standards from requirement discovery to ongoing site attendance.</p>
            </div>
            <div className="clean-grid-3">
              {pillars.map((p) => (
                <div key={p.step} className="dark-step-card">
                  <span className="dark-step-num">{p.step}</span>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TeamSection />

      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="disclaimer-clean">
            <h4>Official Statutory Notice &amp; Profile Disclaimer</h4>
            <p>
              This profile describes service areas we are prepared to discuss. Client-specific deployment, statutory compliance, PF/ESI, payroll, and other obligations will be confirmed according to agreed scope and applicable law. No government empanelment or prior client relationship is claimed in this profile.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
