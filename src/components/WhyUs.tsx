import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './WhyUs.css'

const faqItems = [
  {
    q: 'How fast can you deploy staff after confirming requirements?',
    a: 'For standard housekeeping, helper, or hospital non-clinical roles in Ranchi and Patna, mobilization begins within 3 to 7 business days once written scope and headcount are finalized.',
  },
  {
    q: 'Do you support both temporary staffing and permanent hiring?',
    a: 'Yes. We provide flexible contingent staffing for seasonal surges and rotational shifts, alongside structured screening and direct placement support for long-term operational roles.',
  },
  {
    q: 'How are daily attendance and billing verified?',
    a: 'Attendance is verified daily against client biometric or supervisor-signed muster rolls by our single-point coordinator, and invoices are raised strictly against verified attendance.',
  },
  {
    q: 'How are PF, ESIC, and GST compliance handled?',
    a: 'All statutory obligations, PF/ESIC applicability, payroll structure, and GST terms are confirmed clearly in writing according to agreed contract scope and applicable labor laws before work starts.',
  },
]

export default function WhyUs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="why-us" className="faq-clean">
      <div className="container faq-clean__wrap">
        <div className="faq-clean__head">
          <h2>Have Questions?</h2>
          <p>
            Clear answers on our staffing workflow, deployment timelines, and compliance.{' '}
            <Link to="/why-us" className="faq-clean__more">
              Compare our standards →
            </Link>
          </p>
        </div>

        <div className="faq-clean__list">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className="faq-clean__item">
                <button
                  type="button"
                  className="faq-clean__trigger"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className={`faq-clean__plus ${isOpen ? 'faq-clean__plus--open' : ''}`}>
                    <Icon icon="lucide:plus" width={18} />
                  </span>
                </button>
                {isOpen && <div className="faq-clean__answer">{item.a}</div>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
