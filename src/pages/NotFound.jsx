import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <div className="container section notfound">
      <div className="notfound-emoji">🦴</div>
      <h1>{t('notFound.title')}</h1>
      <p className="muted">{t('notFound.body')}</p>
      <Link to="/" className="btn btn-lg">{t('notFound.cta')}</Link>
    </div>
  )
}
