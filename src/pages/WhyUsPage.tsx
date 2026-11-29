import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import WhyUs from '../components/WhyUs'
import './Pages.css'

const advantages = [
  {
    icon: 'lucide:sliders',
    title: 'Flexible Sourcing',
    desc: 'Tailored staffing from small office teams to 50+ seasonal warehouse or hospital shift deployments.',
  },
  {
    icon: 'lucide:user-check',
    title: 'Single Point Coordinator',
    desc: 'Direct SPOC communication via phone & WhatsApp for daily attendance checks and quick backfills.',
  },
  {
    icon: 'lucide:file-text',
    title: 'Clear Written Terms',
    desc: 'Scope, commercial rates, attendance verification, and statutory obligations agreed upfront in writing.',
  },
  {
    icon: 'lucide:map-pin',
    title: 'Regional Focus',
    desc: 'Registered in Ranchi with active client and facility-management partner focus across Patna, Bihar.',
  },
]

const comparisonRows = [
  {
    aspect: 'Registration',
    unorg: 'Unregistered local agents',
    shree: 'MSME Registered Micro Enterprise (UDYAM-JH20-0143778)',
  },
  {
    aspect: 'Commercial Terms',
    unorg: 'Informal verbal commitments',
    shree: 'Written scope, rate card & payment terms upfront',
  },
  {
    aspect: 'Daily Oversight',
    unorg: 'Fragmented follow-up',
    shree: 'Dedicated SPOC managing rosters & attendance',
  },
  {
    aspect: 'Backfill & Billing',
    unorg: 'Unreplaced absences & manual bills',
    shree: 'Standby pool & muster-verified transparent billing',
  },
]

export default function WhyUsPage() {
  return (
    <div className="subpage">
      <PageHeader
        variant="why-us"
        badge="Why Partner With Us"
        title="Why Organisations Choose"
        highlight="SHREE RaSo RATNA"
        subtitle="Structured sourcing, transparent written terms, and responsive coordination across Bihar & Jharkhand."
        breadcrumbs={[{ label: 'Why Us' }]}
        actions={
          <Link to="/contact" className="btn-clean-primary">
            <span>Start Staffing Discussion</span>
            <Icon icon="lucide:arrow-right" width={15} />
          </Link>
        }
        visual={
          <div className="cph-card cph-card--lime">
            <div className="cph-card__head">
              <span className="cph-card__title">Operational Standards</span>
              <span className="cph-pill cph-pill--white">MSME Verified</span>
            </div>
            <div className="cph-sla-grid">
              <div className="cph-sla-box">
                <strong>100%</strong>
                <span>Written commercial scope</span>
              </div>
              <div className="cph-sla-box">
                <strong>1 SPOC</strong>
                <span>Dedicated coordinator</span>
              </div>
              <div className="cph-sla-box">
                <strong>24–48h</strong>
                <span>Standby replacement target</span>
              </div>
              <div className="cph-sla-box">
                <strong>Muster</strong>
                <span>Attendance-verified billing</span>
              </div>
            </div>
          </div>
        }
      />

      <section className="sub-sec">
        <div className="container clean-grid-2">
          {advantages.map((item) => (
            <div key={item.title} className="clean-card">
              <div className="clean-card__top">
                <div className="clean-card__icon">
                  <Icon icon={item.icon} width={20} />
                </div>
              </div>
              <h3 className="clean-card__title">{item.title}</h3>
              <p className="clean-card__desc" style={{ marginBottom: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dark-bento-box">
            <div className="dark-bento-head">
              <span className="pill-tag pill-tag--lime">Quality Comparison</span>
              <h2>Informal Hiring vs. Structured Staffing</h2>
            </div>

            <div className="clean-table-wrap">
              <table className="clean-table">
                <thead>
                  <tr>
                    <th>Aspect</th>
                    <th>Unorganized Middlemen</th>
                    <th>SHREE RaSo RATNA</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.aspect}>
                      <td>{row.aspect}</td>
                      <td>{row.unorg}</td>
                      <td>{row.shree}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <WhyUs />
    </div>
  )
}
