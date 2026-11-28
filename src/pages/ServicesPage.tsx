import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import { workforceSolutions, onGroundServices, deliveryStages } from '../data/workforceData'
import './Pages.css'

export default function ServicesPage() {
  return (
    <div className="subpage services-page">
      <PageHeader
        variant="services"
        badge="Workforce Solutions & Staffing Services"
        title="Professional Manpower"
        highlight="& Workforce Solutions"
        subtitle="From contingent and permanent staffing to managed on-site coordination, skill screening, and compliance-ready operational support across Bihar & Jharkhand."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <>
            <Link to="/contact" className="ph-btn-primary">
              <span>Request Staffing Quote</span>
              <Icon icon="lucide:arrow-right" width={16} />
            </Link>
            <a href="tel:+919870418329" className="ph-btn-ghost">
              <Icon icon="lucide:phone" width={16} />
              <span>+91-9870418329</span>
            </a>
          </>
        }
        visual={
          <div className="ph-panel-card">
            <div className="ph-panel-head">
              <span className="ph-panel-title">Workforce Solutions Portfolio</span>
              <span className="ph-panel-pill">6 Models · 6 Divisions</span>
            </div>
            <div className="ph-index-list">
              <div className="ph-index-item">
                <span className="ph-index-num">01</span>
                <div>
                  <strong>Contingent & Flexible Staffing</strong>
                  <span>Seasonal, shift-based & contract-to-hire support</span>
                </div>
              </div>
              <div className="ph-index-item">
                <span className="ph-index-num">02</span>
                <div>
                  <strong>Permanent & Direct Recruitment</strong>
                  <span>Role profiling, screening & local placement</span>
                </div>
              </div>
              <div className="ph-index-item">
                <span className="ph-index-num">03</span>
                <div>
                  <strong>Managed Site Coordination</strong>
                  <span>Single SPOC, muster checks & standby relief</span>
                </div>
              </div>
              <div className="ph-index-item">
                <span className="ph-index-num">04</span>
                <div>
                  <strong>Onboarding, Safety & Compliance</strong>
                  <span>PPE orientation & transparent statutory clarity</span>
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* Core Workforce Solutions Suite (ManpowerGroup-Aligned Capabilities) */}
      <section className="subpage-section subpage-section--soft">
        <div className="container">
          <div className="section-head-center">
            <div className="hero__pill-tag">
              <span className="pill-dot" />
              <span className="pill-divider" />
              <span className="pill-text">Engagement Models</span>
            </div>
            <h2 className="overview-title" style={{ marginTop: '14px' }}>
              End-to-End Workforce Solutions Tailored to Your Business
            </h2>
            <p className="faq-main-desc">
              Whether you need flexible contingent headcount for seasonal demand, permanent hiring support, or managed site supervision, we structure engagements around your exact operational goals.
            </p>
          </div>

          <div className="solutions-models-grid">
            {workforceSolutions.map((sol, idx) => (
              <motion.div
                key={sol.id}
                className="solution-model-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="solution-model-card__head">
                  <div className="solution-model-card__icon">
                    <Icon icon={sol.icon} width={24} color="#9bde4a" />
                  </div>
                  <span className="solution-model-card__badge">{sol.badge}</span>
                </div>
                <h3 className="solution-model-card__title">{sol.title}</h3>
                <p className="solution-model-card__desc">{sol.summary}</p>
                <ul className="solution-model-card__points">
                  {sol.highlights.map((pt) => (
                    <li key={pt}>
                      <Icon icon="lucide:check-circle-2" width={15} className="point-icon" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed On-Ground Sectoral Services List */}
      <section className="subpage-section">
        <div className="container">
          <div className="section-head-center">
            <div className="hero__pill-tag">
              <span className="pill-dot" />
              <span className="pill-divider" />
              <span className="pill-text">Field Deployment Divisions</span>
            </div>
            <h2 className="overview-title" style={{ marginTop: '14px' }}>
              Specialized On-Ground Staffing Categories
            </h2>
            <p className="faq-main-desc">
              Explore role specifications, operational duties, and shift-ready manpower categories supplied across hospitals, corporate offices, warehouses, and industrial sites.
            </p>
          </div>

          <div className="services-detailed-list">
            {onGroundServices.map((service, index) => (
              <motion.article
                key={service.id}
                className={`service-detail-row ${index % 2 === 1 ? 'service-detail-row--reverse' : ''}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
              >
                {/* Visual Image Column */}
                <div className="service-detail__visual">
                  <div className="service-detail__img-frame">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="service-detail__img"
                    />
                    <div className="service-detail__badge-tag">
                      <span className="badge-tag-id">{service.id}</span>
                      <span className="badge-tag-cat">{service.category}</span>
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div className="service-detail__content">
                  <div className="service-detail__num">SERVICE #{service.id}</div>
                  <h2 className="service-detail__title">{service.title}</h2>
                  <p className="service-detail__lead">{service.lead}</p>

                  <h3 className="service-detail__subhead">Scope of Responsibilities:</h3>
                  <ul className="service-detail__points">
                    {service.details.map((point, idx) => (
                      <li key={idx} className="service-point-item">
                        <Icon icon="lucide:check-circle-2" width={18} className="point-icon" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-detail__roles-box">
                    <span className="roles-box-label">Typical Roles Deployed:</span>
                    <div className="roles-tags">
                      {service.roles.map((role) => (
                        <span key={role} className="role-tag">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="service-detail__action">
                    <Link to="/contact" className="btn-service-inquire">
                      <span>Inquire About This Service</span>
                      <Icon icon="lucide:arrow-right" width={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Workforce Delivery Lifecycle */}
      <section className="subpage-section subpage-section--dark">
        <div className="container">
          <div className="section-head-center">
            <div className="hero__pill-tag hero__pill-tag--glass">
              <span className="pill-dot" />
              <span className="pill-divider" />
              <span className="pill-text">Operational Methodology</span>
            </div>
            <h2 className="section-title-white">
              Our 4-Stage Workforce Delivery Lifecycle
            </h2>
            <p className="section-desc-light">
              How SHREE RaSo RATNA moves seamlessly from requirement discovery and skill screening to verified onboarding and ongoing attendance governance.
            </p>
          </div>

          <div className="methodology-grid methodology-grid--four">
            {deliveryStages.map((stage) => (
              <div key={stage.step} className="methodology-card">
                <div className="methodology-card__top">
                  <span className="methodology-num">{stage.step}</span>
                  <div className="methodology-icon">
                    <Icon icon={stage.icon} width={20} color="#9bde4a" />
                  </div>
                </div>
                <h3 className="methodology-title">{stage.title}</h3>
                <p className="methodology-desc">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="subpage-cta-banner">
        <div className="container">
          <div className="cta-banner-box">
            <div className="cta-banner-content">
              <h2 className="cta-banner-title">
                Need Customized Workforce for Your Facility?
              </h2>
              <p className="cta-banner-desc">
                Contact our deployment coordination desk. We provide role breakdowns, commercial quotations, and candidate deployment timelines for your specific requirements in Patna & Ranchi.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link to="/contact" className="btn-banner-primary">
                <span>Request Staffing Quote</span>
                <Icon icon="lucide:arrow-right" width={18} />
              </Link>
              <a
                href="https://wa.me/919870418329"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-banner-whatsapp"
              >
                <Icon icon="mdi:whatsapp" width={20} />
                <span>Quick WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
