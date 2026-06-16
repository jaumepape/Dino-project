import { Outlet, NavLink, Link } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'

export default function Layout() {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()

  return (
    <div className="app">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-logo">🦖</span>
            <span className="brand-text">Facts<span className="brand-dot">.app</span></span>
          </Link>
          <nav className="main-nav">
            <NavLink to="/encyclopedia">{t('nav.encyclopedia')}</NavLink>
            <NavLink to="/comparison">{t('nav.comparison')}</NavLink>
            <NavLink to="/encyclopedia" className="btn btn-sm">{t('nav.explore')}</NavLink>
            <LanguageSwitcher />
            <button
              type="button"
              className="theme-toggle"
              onClick={toggle}
              aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
              title={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="brand-logo">🦖</span>
            <strong> Facts.app</strong>
            <p className="muted">{t('footer.tagline')}</p>
          </div>
          <nav className="footer-nav">
            <Link to="/encyclopedia">{t('nav.encyclopedia')}</Link>
            <Link to="/comparison">{t('nav.comparison')}</Link>
            <Link to="/legal/terms-of-service">{t('footer.terms')}</Link>
            <Link to="/admin">Admin</Link>
          </nav>
          <p className="muted small">{t('footer.rights', { year: new Date().getFullYear() })}</p>
        </div>
      </footer>
    </div>
  )
}
