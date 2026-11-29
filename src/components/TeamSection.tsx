import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { teamMembers, TeamCategory } from '../data/teamData'
import './TeamSection.css'

const filterTabs: { key: TeamCategory; label: string }[] = [
  { key: 'all', label: 'All Leadership' },
  { key: 'executive', label: 'Executive' },
  { key: 'growth', label: 'Finance & BDO' },
  { key: 'operations', label: 'Operations' },
]

export default function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamCategory>('all')

  const founder = teamMembers.find((m) => m.featured)
  const otherLeaders = teamMembers.filter((m) => !m.featured)

  const filteredLeaders =
    activeTab === 'all'
      ? otherLeaders
      : otherLeaders.filter((m) => m.category === activeTab)

  const showFounder = (activeTab === 'all' || activeTab === 'executive') && founder

  return (
    <section id="leadership" className="team-clean">
      <div className="container">
        <div className="team-clean__header">
          <div>
            <span className="pill-tag pill-tag--lime" style={{ marginBottom: '12px' }}>
              Founder &amp; Leadership
            </span>
            <h2 className="team-clean__title">Meet Our Leadership Team</h2>
            <p className="team-clean__sub">
              Leadership driving transparent staffing and dependable site operations across Ranchi &amp; Patna.
            </p>
          </div>

          <div className="team-clean__tabs" role="tablist" aria-label="Filter team">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`tc-tab ${activeTab === tab.key ? 'tc-tab--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Founder Spotlight Section Above */}
        {showFounder && (
          <article className="tc-spotlight">
            <div className="tc-spotlight__photo">
              <img
                src={founder.image}
                alt={`${founder.name} — ${founder.designation}`}
              />
            </div>

            <div className="tc-spotlight__body">
              <span className="tc-lime-badge">{founder.designation}</span>
              <h3 className="tc-spotlight__name">{founder.name}</h3>
              {founder.quote && (
                <p className="tc-spotlight__quote">“{founder.quote}”</p>
              )}
              <p className="tc-spotlight__bio">{founder.bio}</p>

              <div className="tc-spotlight__foot">
                <span className="tc-loc">
                  <Icon icon="lucide:map-pin" width={14} />
                  <span>{founder.location}</span>
                </span>
                <Link to="/contact" className="btn-clean-lime">
                  <span>Connect</span>
                  <Icon icon="lucide:arrow-right" width={15} />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* 4-in-a-Row Other Leaders Grid Below */}
        {filteredLeaders.length > 0 && (
          <div className={`tc-grid-4 ${filteredLeaders.length < 4 ? 'tc-grid-4--filtered' : ''}`}>
            {filteredLeaders.map((member) => (
              <article key={member.id} className="tc-card">
                <div className="tc-card__photo">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.designation}`}
                    loading="lazy"
                  />
                </div>

                <div className="tc-card__body">
                  <span className="tc-card__role">{member.designation}</span>
                  <h3 className="tc-card__name">{member.name}</h3>
                  <p className="tc-card__bio">{member.bio}</p>

                  <div className="tc-card__foot">
                    <span className="tc-card__loc">{member.location}</span>
                    <Link to="/contact" className="tc-card__arrow" aria-label={`Contact ${member.name}`}>
                      <Icon icon="lucide:arrow-up-right" width={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
