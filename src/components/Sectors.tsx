import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './Sectors.css'

const featuredSectors = [
  {
    title: 'Healthcare & Hospitals',
    badge: 'Non-Clinical Staff',
    highlight: '24/7 Shifts',
    img: '/images/sector-healthcare.jpg',
  },
  {
    title: 'Corporate Offices & IT',
    badge: 'Facility & Pantry',
    img: '/images/sector-office.jpg',
  },
  {
    title: 'Logistics & Warehousing',
    badge: 'Pick, Pack & Load',
    img: '/images/sector-warehouse.jpg',
  },
  {
    title: 'Manufacturing & Plants',
    badge: 'PPE Compliant',
    img: '/images/sector-manufacturing.jpg',
  },
]

export default function Sectors() {
  return (
    <section id="sectors" className="sectors-cards-section">
      <div className="container">
        <div className="sectors-cards-head">
          <h3 className="sectors-cards-head__title">Industries We Serve</h3>
          <Link to="/sectors" className="sectors-cards-head__link">
            <span>View All 8 Sectors</span>
            <Icon icon="lucide:arrow-right" width={15} />
          </Link>
        </div>

        <div className="sectors-cards-grid">
          {featuredSectors.map((sector) => (
            <Link key={sector.title} to="/sectors" className="sector-photo-card">
              <img
                src={sector.img}
                alt={sector.title}
                className="sector-photo-card__img"
                loading="lazy"
              />
              <div className="sector-photo-card__scrim" />

              <div className="sector-photo-card__tags">
                <span className="spc-tag-glass">{sector.badge}</span>
                {sector.highlight && (
                  <span className="spc-tag-lime">{sector.highlight}</span>
                )}
              </div>

              <span className="sector-photo-card__circle">
                <Icon icon="lucide:arrow-up-right" width={16} />
              </span>

              <div className="sector-photo-card__bottom">
                <h4>{sector.title}</h4>
                <span className="spc-btn">
                  <span>EXPLORE SECTOR</span>
                  <Icon icon="lucide:arrow-right" width={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
