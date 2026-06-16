import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Terms() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <div className="container section legal">
      <header className="page-head">
        <h1>{t('terms.title')}</h1>
        <p className="muted">{t('terms.updated', { year })}</p>
      </header>

      <section>
        <h2>{t('terms.s1Title')}</h2>
        <p>{t('terms.s1Body')}</p>
      </section>

      <section>
        <h2>{t('terms.s2Title')}</h2>
        <ul>
          <li>{t('terms.s2a')}</li>
          <li>{t('terms.s2b')}</li>
          <li>{t('terms.s2c')}</li>
        </ul>
      </section>

      <section>
        <h2>{t('terms.s3Title')}</h2>
        <p className="callout">{t('terms.s3Body')}</p>
      </section>

      <section>
        <h2>{t('terms.s4Title')}</h2>
        <p>{t('terms.s4Intro')}</p>
        <ul>
          <li>{t('terms.s4a')}</li>
          <li>{t('terms.s4b')}</li>
          <li>{t('terms.s4c')}</li>
        </ul>
      </section>

      <section>
        <h2>{t('terms.s5Title')}</h2>
        <p>{t('terms.s5Body')}</p>
      </section>

      <p className="muted small">
        <Link to="/">{t('terms.back')}</Link>
      </p>
    </div>
  )
}
