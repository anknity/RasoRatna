import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './Services.css'

const serviceRows = [
  {
    title: 'Contingent & Temporary Staffing',
    summary: 'Rapid shift-based, seasonal, and contract workforce supply.',
    tags: [
      { label: 'shift-based', lime: false },
      { label: 'seasonal ramp-up', lime: false },
    ],
    scope: 'Flexible Supply',
    preview: '/images/sector-retail.jpg',
  },
  {
    title: 'Permanent & Direct Recruitment',
    summary: 'Screened local hiring for long-term operational and supervisory roles.',
    tags: [{ label: 'verified hiring', lime: true }],
    scope: 'Direct Placement',
    preview: '/images/hero-team.jpg',
  },
  {
    title: 'Non-Clinical Hospital Support',
    summary: 'Ward attendants, patient escorts, pantry & hygiene-trained staff.',
    tags: [
      { label: 'ward attendants', lime: false },
      { label: 'patient care', lime: false },
    ],
    scope: 'Healthcare',
    preview: '/images/sector-healthcare.jpg',
  },
  {
    title: 'Housekeeping & Office Support',
    summary: 'Commercial sanitation, pantry stewards, and daily office aides.',
    tags: [
      { label: 'sanitation', lime: false },
      { label: 'pantry & admin', lime: false },
    ],
    scope: 'Facilities',
    preview: '/images/service-housekeeping.jpg',
  },
  {
    title: 'Warehouse & Manufacturing Helpers',
    summary: 'Loading, pick-pack sorting, and PPE-compliant plant-floor helpers.',
    tags: [
      { label: 'loading & packing', lime: false },
      { label: 'PPE compliant', lime: false },
    ],
    scope: 'Operations',
    preview: '/images/sector-warehouse.jpg',
  },
  {
    title: 'Managed Coordination & Compliance',
    summary: 'Single SPOC oversight, daily muster audits & PF/ESIC clarity.',
    tags: [
      { label: 'single SPOC', lime: false },
      { label: 'muster & PF/ESIC', lime: false },
    ],
    scope: 'Governance',
    preview: '/images/sector-office.jpg',
  },
]

export default function Services() {
  return (
    <section id="services" className="services-table-section">
      <div className="container">
        <div className="services-table-head">
          <div>
            <h3 className="services-table-head__title">Core Manpower Solutions</h3>
            <p className="services-table-head__sub">
              Contingent, permanent &amp; managed workforce services tailored to your operational schedule.
            </p>
          </div>

          <div className="services-table-head__actions">
            <Link to="/services" className="btn-clean-outline">
              <span>Explore All Services</span>
              <Icon icon="lucide:arrow-right" width={15} />
            </Link>
            <Link to="/contact" className="btn-clean-lime">
              <span>Request Staffing</span>
              <Icon icon="lucide:arrow-up-right" width={15} />
            </Link>
          </div>
        </div>

        <div className="services-table-wrap">
          <div className="services-table-cols">
            <div>Service</div>
            <div>Focus</div>
            <div className="text-right">Action</div>
          </div>

          {serviceRows.map((row) => (
            <Link key={row.title} to="/services" className="services-table-row">
              {/* Mobile/Tablet Always-Visible Thumbnail */}
              <div className="st-mobile-thumb">
                <img src={row.preview} alt={row.title} loading="lazy" />
              </div>

              <div className="st-row-main">
                <div className="st-row-title">{row.title}</div>
                <p className="st-row-summary">{row.summary}</p>
              </div>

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
                <span className="st-scope-label">{row.scope}</span>
                <span className="st-action-pill">
                  <span className="st-action-text">Details</span>
                  <Icon icon="lucide:arrow-right" width={15} className="st-row-arrow" />
                </span>
              </div>

              {/* Desktop Hover Image Preview */}
              <div className="st-hover-preview" aria-hidden="true">
                <img src={row.preview} alt="" />
              </div>
            </Link>
          ))}
        </div>

        {/* Clear Bottom CTA Bar on Mobile/Tablet */}
        <div className="services-mobile-cta">
          <Link to="/services" className="btn-clean-primary">
            <span>View Full Service Scope</span>
            <Icon icon="lucide:arrow-right" width={15} />
          </Link>
          <Link to="/contact" className="btn-clean-lime">
            <span>Get A Staffing Quote</span>
            <Icon icon="lucide:arrow-up-right" width={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
