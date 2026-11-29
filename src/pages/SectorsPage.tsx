import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHeader from './PageHeader'
import './Pages.css'

const sectorsDetail = [
  {
    id: '01',
    name: 'Healthcare & Hospitals',
    img: '/images/sector-healthcare.jpg',
    lead: 'Non-clinical ward attendants, patient escorts, pantry staff, and hygiene-trained sanitation teams.',
    roles: ['Ward Attendants', 'Sanitation Staff', 'Patient Escorts', 'Pantry Staff'],
    deliverables: [
      'OPD, corridor, and patient-room sanitation routines.',
      '24/7 three-shift rotation coverage.',
      'Wheelchair & stretcher patient assistance.',
    ],
  },
  {
    id: '02',
    name: 'Corporate Offices & IT/ITES',
    img: '/images/sector-office.jpg',
    lead: 'Well-groomed office assistants, pantry stewards, and facility support teams.',
    roles: ['Office Boys', 'Pantry Stewards', 'Document Runners', 'Front Desk Aides'],
    deliverables: [
      'Workstation & conference room housekeeping.',
      'Beverage service & internal document dispatch.',
      'Disciplined workplace etiquette.',
    ],
  },
  {
    id: '03',
    name: 'Retail, E-commerce & FMCG',
    img: '/images/sector-retail.jpg',
    lead: 'Agile helpers supporting store restocking, order packing, and seasonal volume spikes.',
    roles: ['Store Helpers', 'Packing Associates', 'Sorters', 'Stock Checkers'],
    deliverables: [
      'Pick, pack, labeling, and shelf restocking.',
      'Rapid seasonal & festive headcount scaling.',
      'Inventory counting support.',
    ],
  },
  {
    id: '04',
    name: 'Logistics & Warehousing',
    img: '/images/sector-warehouse.jpg',
    lead: 'Shift-ready workforce for loading, unloading, pallet staging, and dispatch operations.',
    roles: ['Container Loaders', 'Pallet Movers', 'Inventory Helpers', 'Dispatch Stagers'],
    deliverables: [
      'Truck loading/unloading & cross-docking.',
      'Pallet wrapping & warehouse aisle upkeep.',
      'Standby pool to avoid shift absenteeism.',
    ],
  },
  {
    id: '05',
    name: 'Manufacturing & Industrial',
    img: '/images/sector-manufacturing.jpg',
    lead: 'Shop-floor helpers adhering strictly to PPE protocols and plant schedules.',
    roles: ['Plant Helpers', 'Machine Aides', 'Material Handlers', 'Industrial Cleaners'],
    deliverables: [
      'Raw material & finished-goods movement.',
      'Mandatory PPE compliance on site.',
      'Shop-floor housekeeping & scrap clearance.',
    ],
  },
  {
    id: '06',
    name: 'Educational Institutions',
    img: '/images/sector-education.jpg',
    lead: 'Verified campus housekeeping, lab aides, and exam-hall support staff.',
    roles: ['Campus Cleaners', 'Lab Aides', 'Exam Coordinators', 'Ground Helpers'],
    deliverables: [
      'Classroom & washroom hygiene upkeep.',
      'Exam hall & auditorium setup.',
      'Background-verified campus personnel.',
    ],
  },
  {
    id: '07',
    name: 'Construction & Engineering',
    img: '/images/sector-construction.jpg',
    lead: 'Reliable site helpers supporting material handling and civil site cleanup.',
    roles: ['Site Helpers', 'Material Crew', 'Debris Clearance', 'Civil Support'],
    deliverables: [
      'On-site material shifting & preparation.',
      'Helmet, boot & vest safety compliance.',
      'Rubble & site cleanup assistance.',
    ],
  },
  {
    id: '08',
    name: 'Facilities Management Partners',
    img: '/images/service-housekeeping.jpg',
    lead: 'Dependable local manpower subcontracting for national and regional FM firms.',
    roles: ['Subcontract Teams', 'Relief Backfills', 'Site Coordinators'],
    deliverables: [
      'Local sourcing across Patna & Ranchi.',
      'Muster-verified transparent billing.',
      'Aligned to primary FM client SLAs.',
    ],
  },
]

export default function SectorsPage() {
  return (
    <div className="subpage">
      <PageHeader
        variant="sectors"
        badge="Industry Coverage"
        title="Sectors We Serve Across"
        highlight="Bihar & Jharkhand"
        subtitle="Verified, shift-ready manpower supporting hospitals, offices, supply chains, campuses, and industrial plants."
        breadcrumbs={[{ label: 'Sectors' }]}
        actions={
          <Link to="/contact" className="btn-clean-primary">
            <span>Discuss Sector Staffing</span>
            <Icon icon="lucide:arrow-right" width={15} />
          </Link>
        }
        visual={
          <div className="cph-card cph-card--lime">
            <div className="cph-card__head">
              <span className="cph-card__title">8 Core Verticals</span>
              <span className="cph-pill cph-pill--white">Shift-Ready</span>
            </div>
            <div className="cph-sector-chips">
              {sectorsDetail.map((s) => (
                <div key={s.id} className="cph-chip">
                  <span>{s.id}</span>
                  <span>{s.name.split('&')[0].trim()}</span>
                </div>
              ))}
            </div>
            <div className="cph-foot-bar">
              <span>Coverage</span>
              <span>Ranchi HQ · Patna, Bihar</span>
            </div>
          </div>
        }
      />

      <section className="sub-sec">
        <div className="container">
          <div className="clean-grid-2">
            {sectorsDetail.map((sec) => (
              <article key={sec.id} className="sector-full-card">
                <div className="sector-full-card__img">
                  <img src={sec.img} alt={sec.name} loading="lazy" />
                  <span className="clean-detail-badge">Sector {sec.id}</span>
                </div>

                <div className="sector-full-card__body">
                  <h3>{sec.name}</h3>
                  <p className="clean-card__desc">{sec.lead}</p>

                  <div className="clean-chips">
                    {sec.roles.map((r) => (
                      <span key={r} className="clean-chip">
                        {r}
                      </span>
                    ))}
                  </div>

                  <ul className="clean-list">
                    {sec.deliverables.map((d) => (
                      <li key={d}>
                        <Icon icon="lucide:check" width={14} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sub-sec" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="dark-bento-box">
            <div className="dark-bento-head" style={{ marginBottom: 0 }}>
              <span className="pill-tag pill-tag--lime">Compliance &amp; Registration</span>
              <h2>UDYAM-JH20-0143778</h2>
              <p>
                SHREE RaSo RATNA is a Registered Micro Enterprise under the Ministry of MSME, Government of India. All deployments, PF/ESIC/GST terms, and responsibilities are confirmed in writing per agreed scope and applicable labor laws.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
