import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './About.css'

export default function About() {
  return (
    <>
      {/* Centered Mission Statement */}
      <section id="about" className="mission-section">
        <div className="container mission-section__wrap">
          <img
            src="/images/sector-office.jpg"
            alt="Corporate Office Support"
            className="mission-deco mission-deco--left"
          />
          <img
            src="/images/sector-healthcare.jpg"
            alt="Healthcare Support"
            className="mission-deco mission-deco--right"
          />

          <h2 className="mission-section__title">
            Dependable Manpower. <br />
            Transparent Coordination.
          </h2>
          <p className="mission-section__desc">
            Registered under the Ministry of MSME (UDYAM-JH20-0143778), SHREE RaSo RATNA connects hospitals, offices, warehouses, and industrial sites across Ranchi and Patna with verified workforce support.
          </p>

          <div className="mission-section__actions">
            <Link to="/services" className="btn-clean-outline">
              <span>View Services</span>
              <Icon icon="lucide:arrow-right" width={16} />
            </Link>
            <Link to="/about" className="mission-link-text">
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 4-Tile Bento Strip */}
      <section className="bento-strip">
        <div className="container bento-strip__grid">
          <div className="bento-tile bento-tile--light">We</div>

          <Link to="/services" className="bento-tile bento-tile--photo">
            <img src="/images/sector-healthcare.jpg" alt="Deploy Workforce" />
            <div className="bento-tile__scrim" />
            <span>Deploy</span>
          </Link>

          <Link to="/services" className="bento-tile bento-tile--lime" aria-label="Explore Services">
            <Icon icon="lucide:arrow-right" width={42} className="bento-arrow" />
          </Link>

          <Link to="/sectors" className="bento-tile bento-tile--photo">
            <img src="/images/sector-warehouse.jpg" alt="Skilled Talent" />
            <div className="bento-tile__scrim" />
            <span>Talent</span>
          </Link>
        </div>
      </section>
    </>
  )
}
