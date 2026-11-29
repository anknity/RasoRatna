import './Stats.css'

const impactItems = [
  { value: '8+', label: 'Industry Sectors' },
  { value: '100%', label: 'Written Terms' },
  { value: '1 SPOC', label: 'Dedicated Coordinator' },
]

export default function Stats() {
  return (
    <section className="impact-section">
      <div className="container">
        <div className="impact-card">
          <div className="impact-orb impact-orb--tr" aria-hidden="true" />
          <div className="impact-orb impact-orb--bl" aria-hidden="true" />

          <div className="impact-grid">
            <div className="impact-intro">
              <h3>
                Built on Clear
                <br />
                Accountability
              </h3>
              <p>
                MSME registered (UDYAM-JH20-0143778) serving Ranchi &amp; Patna with transparent terms.
              </p>
            </div>

            {impactItems.map((item) => (
              <div key={item.label} className="impact-metric">
                <span className="impact-metric__val">{item.value}</span>
                <span className="impact-metric__label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
