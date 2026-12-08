import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { teamMembers, TeamCategory, TeamMember } from '../data/teamData'
import './TeamSection.css'

const filterTabs: { key: TeamCategory; label: string }[] = [
  { key: 'all', label: 'All Leadership' },
  { key: 'executive', label: 'Executive' },
  { key: 'growth', label: 'Finance & BDO' },
  { key: 'operations', label: 'Operations' },
]

export default function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamCategory>('all')
  const [selectedLeader, setSelectedLeader] = useState<TeamMember | null>(null)

  useEffect(() => {
    if (!selectedLeader) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLeader(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedLeader])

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
                <div className="tc-spotlight__actions">
                  {founder.fullBio && founder.fullBio.length > 0 && (
                    <button
                      type="button"
                      className="tc-spotlight__learn"
                      onClick={() => setSelectedLeader(founder)}
                      aria-label={`Learn more about ${founder.name}, ${founder.designation}`}
                    >
                      <span>Learn More</span>
                      <Icon icon="lucide:arrow-right" width={14} />
                    </button>
                  )}
                  <Link to="/contact" className="btn-clean-lime">
                    <span>Connect</span>
                    <Icon icon="lucide:arrow-right" width={15} />
                  </Link>
                </div>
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
                    <div className="tc-card__actions">
                      {member.fullBio && member.fullBio.length > 0 && (
                        <button
                          type="button"
                          className="tc-card__learn"
                          onClick={() => setSelectedLeader(member)}
                          aria-label={`Learn more about ${member.name}, ${member.designation}`}
                        >
                          <span>Learn More</span>
                          <Icon icon="lucide:arrow-right" width={13} />
                        </button>
                      )}
                      <Link to="/contact" className="tc-card__arrow" aria-label={`Contact ${member.name}`}>
                        <Icon icon="lucide:arrow-up-right" width={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedLeader && (
        <div
          className="tc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tc-modal-name"
          onClick={() => setSelectedLeader(null)}
        >
          <div className="tc-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="tc-modal__close"
              onClick={() => setSelectedLeader(null)}
              aria-label="Close leadership profile"
            >
              <Icon icon="lucide:x" width={18} />
            </button>

            <div className="tc-modal__header">
              <div className="tc-modal__photo">
                <img
                  src={selectedLeader.image}
                  alt={`${selectedLeader.name} — ${selectedLeader.designation}`}
                />
              </div>
              <div className="tc-modal__meta">
                <span className="tc-lime-badge">{selectedLeader.designation}</span>
                <h3 id="tc-modal-name" className="tc-modal__name">
                  {selectedLeader.name}
                </h3>
                <p className="tc-modal__dept">{selectedLeader.department}</p>
                <span className="tc-modal__loc">
                  <Icon icon="lucide:map-pin" width={14} />
                  <span>{selectedLeader.location}</span>
                </span>
                {selectedLeader.highlights.length > 0 && (
                  <div className="tc-modal__tags">
                    {selectedLeader.highlights.map((tag) => (
                      <span key={tag} className="tc-modal__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="tc-modal__body">
              {(selectedLeader.fullBio && selectedLeader.fullBio.length > 0
                ? selectedLeader.fullBio
                : [selectedLeader.bio]
              ).map((paragraph, idx) => (
                <p key={idx} className="tc-modal__p">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="tc-modal__footer">
              <button
                type="button"
                className="btn-clean-outline"
                onClick={() => setSelectedLeader(null)}
              >
                Close
              </button>
              <Link
                to="/contact"
                className="btn-clean-lime"
                onClick={() => setSelectedLeader(null)}
              >
                <span>Connect With Us</span>
                <Icon icon="lucide:arrow-right" width={15} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
