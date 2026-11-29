import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './Services.css'

const serviceRows = [
  {
    title: 'Contingent & Temporary Staffing',
    tags: [{ label: 'shift-based', lime: false }, { label: 'seasonal ramp-up', lime: false }],
    scope: 'Flexible Supply',
    preview: '/images/sector-retail.jpg',
  },
  {
    title: 'Permanent & Direct Recruitment',
    tags: [{ label: 'verified hiring', lime: true }],
    scope: 'Direct Placement',
    preview: '/images/hero-team.jpg',
  },
  {
    title: 'Non-Clinical Hospital Support',
    tags: [{ label: 'ward attendants', lime: false }, { label: 'patient care', lime: false }],
    scope: 'Healthcare',
    preview: '/images/sector-healthcare.jpg',
  },
  {
    title: 'Housekeeping & Office Support',
    tags: [{ label: 'sanitation', lime: false }, { label: 'pantry & admin', lime: false }],
    scope: 'Facilities',
    preview: '/images/service-housekeeping.jpg',
  },
  {
    title: 'Warehouse & Manufacturing Helpers',
    tags: [{ label: 'loading & packing', lime: false }, { label: 'PPE compliant', lime: false }],
    scope: 'Operations',
    preview: '/images/sector-warehouse.jpg',
  },
  {
    title: 'Managed Coordination & Compliance',
    tags: [{ label: 'single SPOC', lime: false }, { label: 'muster & PF/ESIC', lime: false }],
    scope: 'Governance',
    preview: '/images/sector-office.jpg',
  },
]

export default function Services() {
  return (
    <section id="services" className="services-table-section">
      <div className="container">
        <div className="services-table-head">
          <h3 className="services-table-head__title">Core Manpower Solutions</h3>
          <p className="services-table-head__sub">
            Contingent, permanent &amp; managed workforce services tailored to your operational schedule.
          </p>
        </div>

        <div className="services-table-wrap">
          <div className="services-table-cols">
            <div>Service</div>
            <div>Focus</div>
            <div className="text-right">Delivery</div>
          </div>

          {serviceRows.map((row) => (
            <Link key={row.title} to="/services" className="services-table-row">
              <div className="st-row-title">{row.title}</div>

              <div className="st-row-tags">
                {row.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`st-tag ${tag.lime ? 'st-tag--lime' : ''}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <div className="st-row-scope">
                <span>{row.scope}</span>
                <Icon icon="lucide:arrow-right" width={16} className="st-row-arrow" />
              </div>

              {/* Hover Image Preview */}
              <div className="st-hover-preview" aria-hidden="true">
                <img src={row.preview} alt="" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
