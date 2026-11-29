import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import { workforceSolutions, onGroundServices, deliveryStages } from '../data/workforceData'
import './Pages.css'

export default function ServicesPage() {
  return (
    <div className="subpage">
      <PageHeader
        variant="services"
        badge="Workforce Solutions & Staffing"
        title="Complete Manpower"
        highlight="Solutions"
        subtitle="Contingent staffing, permanent recruitment, managed site coordination, and verified field teams across Bihar & Jharkhand."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <>
            <Link to="/contact" className="btn-clean-primary">
              <span>Request Quote</span>
              <Icon icon="lucide:arrow-right" width={15} />
            </Link>
            <a href="tel:+919870418329" className="btn-clean-outline">
              <Icon icon="lucide:phone" width={15} />
              <span>+91-9870418329</span>
            </a>
          </>
        }
        visual={
          <div className="cph-card cph-card--dark">
            <div className="cph-card__head">
              <span className="cph-card__title">Staffing Portfolio</span>
              <span className="cph-pill cph-pill--lime">6 Models</span>
            </div>
            <div className="cph-rows">
              <div className="cph-row">
                <span className="cph-row-num">01</span>
                <div>
                  <strong>Contingent &amp; Temporary Staffing</strong>
                  <span>Shift-based &amp; seasonal flexibility</span>
                </div>
              </div>
              <div className="cph-row">
                <span className="cph-row-num">02</span>
                <div>
                  <strong>Permanent &amp; Direct Hiring</strong>
                  <span>Screened local placement</span>
                </div>
              </div>
              <div className="cph-row">
                <span className="cph-row-num">03</span>
                <div>
                  <strong>Managed Site Coordination</strong>
                  <span>Single SPOC &amp; attendance audits</span>
                </div>
              </div>
              <div className="cph-row">
                <span className="cph-row-num">04</span>
                <div>
                  <strong>Onboarding &amp; Compliance</strong>
                  <span>PPE briefing &amp; statutory clarity</span>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* Engagement Models */}
      <section className="sub-sec">
        <div className="container">
          <div className="sub-sec__head">
            <div>
              <span className="pill-tag">Engagement Models</span>
              <h2 className="sub-sec__title">Flexible Workforce Solutions</h2>
            </div>
            <p className="sub-sec__desc">
              Structured around your shift rosters, compliance standards, and hiring timelines.
            </p>
          </div>

          <div className="clean-grid-3">
            {workforceSolutions.map((sol) => (
              <div key={sol.id} className="clean-card">
                <div className="clean-card__top">
                  <div className="clean-card__icon">
                    <Icon icon={sol.icon} width={20} />
                  </div>
                  <span className="pill-tag pill-tag--lime">{sol.badge}</span>
                </div>
                <h3 className="clean-card__title">{sol.title}</h3>
                <p className="clean-card__desc">{sol.summary}</p>
                <ul className="clean-list">
                  {sol.highlights.map((pt) => (
                    <li key={pt}>
                      <Icon icon="lucide:check" width={14} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* On-Ground Divisions */}
      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sub-sec__head">
            <div>
              <span className="pill-tag">Field Divisions</span>
              <h2 className="sub-sec__title">On-Ground Staffing Categories</h2>
            </div>
          </div>

          <div className="clean-detail-list">
            {onGroundServices.map((svc, idx) => (
              <article
                key={svc.id}
                className={`clean-detail-row ${idx % 2 === 1 ? 'clean-detail-row--rev' : ''}`}
              >
                <div className="clean-detail-media">
                  <img src={svc.img} alt={svc.title} loading="lazy" />
                  <span className="clean-detail-badge">
                    {svc.id} · {svc.category}
                  </span>
                </div>

                <div className="clean-detail-body">
                  <h3>{svc.title}</h3>
                  <p className="clean-detail-lead">{svc.lead}</p>
                  <ul className="clean-list">
                    {svc.details.slice(0, 4).map((pt) => (
                      <li key={pt}>
                        <Icon icon="lucide:check" width={14} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="clean-chips">
                    {svc.roles.map((r) => (
                      <span key={r} className="clean-chip">
                        {r}
                      </span>
                    ))}
                  </div>
                  <Link to="/contact" className="btn-clean-primary">
                    <span>Inquire Now</span>
                    <Icon icon="lucide:arrow-right" width={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Lifecycle */}
      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dark-bento-box">
            <div className="dark-bento-head">
              <span className="pill-tag pill-tag--lime">Delivery Lifecycle</span>
              <h2>4-Stage Workforce Process</h2>
              <p>From requirement scoping and skill screening to verified onboarding and daily attendance audits.</p>
            </div>
            <div className="dark-grid-4">
              {deliveryStages.map((s) => (
                <div key={s.step} className="dark-step-card">
                  <span className="dark-step-num">{s.step}</span>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sub-cta">
        <div className="container">
          <div className="sub-cta__box">
            <div>
              <h2>Need Staffing for Your Facility?</h2>
              <p>Discuss roles, headcount, and deployment timelines directly with our Ranchi &amp; Patna desk.</p>
            </div>
            <div className="sub-cta__btns">
              <Link to="/contact" className="btn-clean-primary">
                <span>Request Quote</span>
                <Icon icon="lucide:arrow-right" width={15} />
              </Link>
              <a
                href="https://wa.me/919870418329"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clean-outline"
              >
                <Icon icon="mdi:whatsapp" width={17} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
