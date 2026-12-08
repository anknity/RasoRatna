import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './PageHeader.css'

export type PageHeaderVariant = 'services' | 'sectors' | 'about' | 'why-us' | 'careers' | 'contact'

interface PageHeaderProps {
  variant: PageHeaderVariant
  badge: string
  title: string
  highlight?: string
  subtitle: string
  breadcrumbs: { label: string; path?: string }[]
  actions?: ReactNode
  visual?: ReactNode
}

export default function PageHeader({
  variant,
  badge,
  title,
  highlight,
  subtitle,
  breadcrumbs,
  actions,
  visual,
}: PageHeaderProps) {
  return (
    <section className={`clean-ph clean-ph--${variant}`}>
      <div className="container clean-ph__grid">
        <div className="clean-ph__left">
          <nav className="clean-ph__crumbs" aria-label="Breadcrumbs">
            <Link to="/" className="crumb-link">
              <Icon icon="lucide:home" width={13} />
              <span>Home</span>
            </Link>
            {breadcrumbs.map((c, idx) => (
              <span key={idx} className="crumb-sep-wrap">
                <Icon icon="lucide:chevron-right" width={12} />
                {c.path ? (
                  <Link to={c.path} className="crumb-link">
                    {c.label}
                  </Link>
                ) : (
                  <span className="crumb-active">{c.label}</span>
                )}
              </span>
            ))}
          </nav>

          <span className="pill-tag pill-tag--lime clean-ph__badge">{badge}</span>

          <h1 className="clean-ph__title">
            {title} {highlight && <span className="clean-ph__underline">{highlight}</span>}
          </h1>

          <p className="clean-ph__sub">{subtitle}</p>

          {actions && <div className="clean-ph__actions">{actions}</div>}
        </div>

        {visual && <div className="clean-ph__right">{visual}</div>}
      </div>
    </section>
  )
}
