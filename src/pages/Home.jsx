import { Link } from 'react-router-dom'
import { useDinosaurs } from '../hooks/useDinosaurs.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import DinoCard from '../components/DinoCard.jsx'

export default function Home() {
  const { t } = useI18n()
  const { dinosaurs } = useDinosaurs()
  const featured = dinosaurs.slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">{t('home.eyebrow')}</p>
          <h1>
            {t('home.titleA')}<span className="grad">{t('home.titleHi')}</span>
          </h1>
          <p className="hero-sub">{t('home.sub')}</p>
          <p className="hero-note">{t('home.note')}</p>
          <div className="hero-cta">
            <Link to="/encyclopedia" className="btn btn-lg">{t('home.ctaExplore')}</Link>
            <Link to="/comparison" className="btn btn-lg btn-ghost">{t('home.ctaCompare')}</Link>
          </div>
          <div className="hero-emojis" aria-hidden="true">🦖 🦕 🦴 🌋</div>
        </div>
      </section>

      <section className="container section">
        <div className="features">
          <article className="feature">
            <div className="feature-icon">📚</div>
            <h3>{t('home.f1Title')}</h3>
            <p>{t('home.f1Body')}</p>
            <Link to="/encyclopedia" className="link-arrow">{t('home.f1Link')}</Link>
          </article>
          <article className="feature">
            <div className="feature-icon">⚖️</div>
            <h3>{t('home.f2Title')}</h3>
            <p>{t('home.f2Body')}</p>
            <Link to="/comparison" className="link-arrow">{t('home.f2Link')}</Link>
          </article>
          <article className="feature">
            <div className="feature-icon">🧊</div>
            <h3>{t('home.f3Title')}</h3>
            <p>{t('home.f3Body')}</p>
            <Link to="/encyclopedia" className="link-arrow">{t('home.f3Link')}</Link>
          </article>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>{t('home.featuredTitle')}</h2>
          <Link to="/encyclopedia" className="link-arrow">{t('home.featuredAll')}</Link>
        </div>
        <div className="dino-grid">
          {featured.map((d) => (
            <DinoCard key={d.slug} dino={d} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="cta-band">
          <h2>{t('home.bandTitle')}</h2>
          <p>{t('home.bandBody')}</p>
          <Link to="/encyclopedia" className="btn btn-lg">{t('home.bandCta')}</Link>
        </div>
      </section>
    </>
  )
}
