import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function DinoCard({ dino }) {
  const { t, lang } = useI18n()
  const loc = dino.i18n[lang] || dino.i18n.en

  return (
    <Link to={`/dinosaur/${dino.slug}`} className="dino-card">
      <div className="dino-card-art" style={{ '--accent': dino.color }}>
        <span className="dino-card-emoji">{dino.emoji}</span>
      </div>
      <div className="dino-card-body">
        <h3>{dino.name}</h3>
        <p className="muted small">{dino.species}</p>
        <div className="dino-card-tags">
          <span className="tag">{t(`diet.${dino.diet}`)}</span>
          <span className="tag tag-ghost">{loc.period}</span>
        </div>
      </div>
    </Link>
  )
}
