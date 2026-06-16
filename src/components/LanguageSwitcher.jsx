import { useI18n } from '../i18n/LanguageContext.jsx'
import { LANGS } from '../i18n/translations.js'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()

  return (
    <label className="lang-switcher" title={t('lang.label')}>
      <span className="sr-only">{t('lang.label')}</span>
      <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t('lang.label')}>
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.flag} {l.label}
          </option>
        ))}
      </select>
    </label>
  )
}
