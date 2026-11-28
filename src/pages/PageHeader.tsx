import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import './PageHeader.css'

export type PageHeaderVariant = 'services' | 'sectors' | 'about' | 'why-us' | 'contact'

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
    <section className={`page-header page-header--${variant}`}>
      <div className="page-header__pattern" aria-hidden="true" />
      <div className="page-header__glow" aria-hidden="true" />
      <div className="page-header__glow-secondary" aria-hidden="true" />

      <div className="container page-header__inner">
        {/* Left Column: Breadcrumbs, Eyebrow Pill, Title, Subtitle & Actions */}
        <div className="page-header__left">
          <motion.nav
            className="page-header__breadcrumbs"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            aria-label="Breadcrumbs"
          >
            <Link to="/" className="breadcrumb-item breadcrumb-item--home">
              <Icon icon="lucide:home" width={14} />
              <span>Home</span>
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={idx} className="breadcrumb-wrapper">
                <Icon icon="lucide:chevron-right" width={12} className="breadcrumb-sep" />
                {crumb.path ? (
                  <Link to={crumb.path} className="breadcrumb-item">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="breadcrumb-item breadcrumb-item--active">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </motion.nav>

          <motion.div
            className="page-header__badge"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.06 }}
          >
            <span className="badge-dot" />
            <span className="badge-bar" />
            <span className="badge-text">{badge}</span>
          </motion.div>

          <motion.h1
            className="page-header__title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            {title} {highlight && <span className="title-highlight">{highlight}</span>}
          </motion.h1>

          <motion.p
            className="page-header__subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            {subtitle}
          </motion.p>

          {actions && (
            <motion.div
              className="page-header__actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
            >
              {actions}
            </motion.div>
          )}
        </div>

        {/* Right Column: Clean Purpose-Built Interactive / Summary Panel */}
        {visual && (
          <motion.div
            className="page-header__right"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            {visual}
          </motion.div>
        )}
      </div>
    </section>
  )
}
