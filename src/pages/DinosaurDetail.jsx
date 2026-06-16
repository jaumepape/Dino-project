import { useParams, Link } from 'react-router-dom'
import { useDinosaur } from '../hooks/useDinosaurs.js'
import { stats } from '../data/stats.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function DinosaurDetail() {
  const { slug } = useParams()
  const { t, lang, locale } = useI18n()
  const { dinosaur: dino, loading, error } = useDinosaur(slug)

  if (loading) {
    return (
      <div className="container section">
        <p className="empty">{t('common.loading')}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container section">
        <p className="empty">{t('common.error')}</p>
        <Link to="/encyclopedia" className="btn">{t('detail.backToEnc')}</Link>
      </div>
    )
  }

  if (!dino) {
    return (
      <div className="container section">
        <h1>{t('detail.notFoundTitle')}</h1>
        <p className="muted">{t('detail.notFoundBody', { slug })}</p>
        <Link to="/encyclopedia" className="btn">{t('detail.backToEnc')}</Link>
      </div>
    )
  }

  const loc = dino.i18n[lang] || dino.i18n.en

  const statValues = {
    length: `${dino.length} m`,
    height: `${dino.height} m`,
    weight: `${dino.weight.toLocaleString(locale)} kg`,
    speed: `${dino.speed} km/h`,
  }

  const metaRows = [
    [t('detail.mPeriod'), `${loc.period} (${loc.epoch})`],
    [t('detail.mLocation'), loc.location],
    [t('detail.mDiet'), t(`diet.${dino.diet}`)],
    [t('detail.mTaxonomy'), dino.taxonomy],
  ]

  return (
    <div className="container section">
      <nav className="breadcrumb">
        <Link to="/encyclopedia">{t('detail.breadcrumb')}</Link>
        <span>/</span>
        <span>{dino.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-viz" style={{ '--accent': dino.color }}>
          <div className="viz-badge">{t('detail.vizBadge')}</div>
          <span className="viz-emoji">{dino.emoji}</span>
          <p className="viz-note muted small">{t('detail.vizNote')}</p>
        </div>

        <div className="detail-head">
          <h1>{dino.name}</h1>
          <p className="species">{dino.species}</p>
          <p className="etymology">{loc.etymology}</p>

          <div className="stat-row">
            {stats.map((s) => (
              <div className="stat-pill" key={s.key}>
                <span className="stat-pill-label">{t(`stats.${s.key}`)}</span>
                <span className="stat-pill-value">{statValues[s.key]}</span>
              </div>
            ))}
          </div>

          <Link to="/comparison" className="btn btn-ghost">{t('detail.compare')}</Link>
        </div>
      </div>

      <div className="detail-cols">
        <section className="detail-main">
          <h2>{t('detail.description')}</h2>
          <p className="lead">{loc.description}</p>

          <h2>{t('detail.facts')}</h2>
          <ul className="facts-list">
            {loc.facts.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </section>

        <aside className="detail-aside">
          <h3>{t('detail.basics')}</h3>
          <dl className="meta-list">
            {metaRows.map(([k, v]) => (
              <div className="meta-item" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  )
}
