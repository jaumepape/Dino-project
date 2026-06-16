import { useState } from 'react'
import { useDinosaurs } from '../hooks/useDinosaurs.js'
import { stats } from '../data/stats.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Comparison() {
  const { t, locale } = useI18n()
  const { dinosaurs, loading, error } = useDinosaurs()
  const [selected, setSelected] = useState(['allosaurus', 'stegosaurus'])

  const toggle = (slug) => {
    setSelected((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length < 4
          ? [...prev, slug]
          : prev,
    )
  }

  const chosen = selected
    .map((s) => dinosaurs.find((d) => d.slug === s))
    .filter(Boolean)

  return (
    <div className="container section">
      <header className="page-head">
        <h1>{t('cmp.title')}</h1>
        <p className="muted">{t('cmp.desc')}</p>
      </header>

      {error && <p className="empty">{t('common.error')}</p>}
      {!error && loading && <p className="empty">{t('common.loading')}</p>}

      {!error && !loading && (
      <>
      <div className="picker">
        {dinosaurs.map((d) => {
          const active = selected.includes(d.slug)
          const disabled = !active && selected.length >= 4
          return (
            <button
              key={d.slug}
              className={`picker-item ${active ? 'picker-active' : ''}`}
              onClick={() => toggle(d.slug)}
              disabled={disabled}
              style={active ? { '--accent': d.color } : undefined}
            >
              <span>{d.emoji}</span> {d.name}
            </button>
          )
        })}
      </div>

      {chosen.length === 0 ? (
        <p className="empty">{t('cmp.emptyNone')}</p>
      ) : (
        <div className="compare">
          {stats.map((stat) => {
            const max = Math.max(...chosen.map((d) => d[stat.key]))
            return (
              <div className="compare-block" key={stat.key}>
                <h3>
                  {t(`stats.${stat.key}`)} <span className="muted small">({stat.unit})</span>
                </h3>
                {chosen.map((d) => (
                  <div className="bar-row" key={d.slug}>
                    <span className="bar-label">{d.name}</span>
                    <div className="bar-track">
                      <div
                        className="bar-fill"
                        style={{
                          width: `${(d[stat.key] / max) * 100}%`,
                          background: d.color,
                        }}
                      >
                        <span className="bar-value">
                          {d[stat.key].toLocaleString(locale)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      )}
      </>
      )}
    </div>
  )
}
