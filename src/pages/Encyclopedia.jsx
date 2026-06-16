import { useState, useMemo } from 'react'
import { useDinosaurs } from '../hooks/useDinosaurs.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import DinoCard from '../components/DinoCard.jsx'

const dietKeys = ['all', 'carnivore', 'herbivore', 'omnivore']

export default function Encyclopedia() {
  const { t } = useI18n()
  const { dinosaurs, loading, error } = useDinosaurs()
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dinosaurs.filter((d) => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.species.toLowerCase().includes(q)
      const matchesDiet = diet === 'all' || d.diet === diet
      return matchesQuery && matchesDiet
    })
  }, [dinosaurs, query, diet])

  return (
    <div className="container section">
      <header className="page-head">
        <h1>{t('enc.title')}</h1>
        <p className="muted">{t('enc.desc')}</p>
      </header>

      <div className="toolbar">
        <input
          type="search"
          className="input search"
          placeholder={t('enc.search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips">
          {dietKeys.map((k) => (
            <button
              key={k}
              className={`chip ${diet === k ? 'chip-active' : ''}`}
              onClick={() => setDiet(k)}
            >
              {k === 'all' ? t('enc.all') : t(`diet.${k}`)}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <p className="empty">{t('common.error')}</p>
      ) : loading ? (
        <p className="empty">{t('common.loading')}</p>
      ) : (
        <>
      <p className="muted small result-count">
        {filtered.length} {filtered.length === 1 ? t('enc.countOne') : t('enc.countMany')}
      </p>

      {filtered.length > 0 ? (
        <div className="dino-grid">
          {filtered.map((d) => (
            <DinoCard key={d.slug} dino={d} />
          ))}
        </div>
      ) : (
        <p className="empty">{t('enc.empty')}</p>
      )}
        </>
      )}
    </div>
  )
}
