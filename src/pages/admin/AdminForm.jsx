// Formulari de creació i edició d'un dinosaure. La mateixa pàgina serveix per a
// /admin/new (sense slug a la ruta) i /admin/:slug/edit (carrega el dinosaure existent).

import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { LANGS } from '../../i18n/translations.js'
import { createDinosaur, fetchDinosaur, updateDinosaur } from '../../api/client.js'

const DIETS = ['carnivore', 'herbivore', 'omnivore']

// Camps localitzats que cada idioma ha de tenir.
function emptyLocale() {
  return { etymology: '', period: '', epoch: '', location: '', description: '', facts: '' }
}

// Estat inicial buit del formulari (per a la creació).
function emptyForm() {
  const i18n = {}
  for (const { code } of LANGS) i18n[code] = emptyLocale()
  return {
    slug: '', name: '', species: '', taxonomy: '', diet: 'carnivore',
    length: '', height: '', weight: '', speed: '', emoji: '🦕', color: '#4f9d69',
    i18n,
  }
}

// Converteix el dinosaure de l'API al model editable del formulari (facts: array → text).
function toForm(dino) {
  const i18n = {}
  for (const { code } of LANGS) {
    const loc = dino.i18n?.[code] || {}
    i18n[code] = {
      etymology: loc.etymology || '', period: loc.period || '', epoch: loc.epoch || '',
      location: loc.location || '', description: loc.description || '',
      facts: (loc.facts || []).join('\n'),
    }
  }
  return {
    slug: dino.slug, name: dino.name, species: dino.species, taxonomy: dino.taxonomy,
    diet: dino.diet, length: dino.length, height: dino.height, weight: dino.weight,
    speed: dino.speed, emoji: dino.emoji, color: dino.color, i18n,
  }
}

// Converteix el model del formulari al cos que espera l'API (números i facts: text → array).
function toPayload(form) {
  const i18n = {}
  for (const { code } of LANGS) {
    const loc = form.i18n[code]
    i18n[code] = {
      etymology: loc.etymology, period: loc.period, epoch: loc.epoch,
      location: loc.location, description: loc.description,
      facts: loc.facts.split('\n').map((f) => f.trim()).filter(Boolean),
    }
  }
  return {
    slug: form.slug.trim(),
    name: form.name.trim(),
    species: form.species.trim(),
    taxonomy: form.taxonomy.trim(),
    diet: form.diet,
    length: Number(form.length),
    height: Number(form.height),
    weight: Number(form.weight),
    speed: Number(form.speed),
    emoji: form.emoji.trim(),
    color: form.color,
    i18n,
  }
}

export default function AdminForm() {
  const { slug } = useParams()
  const isEdit = Boolean(slug)
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [activeLang, setActiveLang] = useState(LANGS[0].code)

  useEffect(() => {
    if (!isEdit) return
    let active = true
    setLoading(true)
    fetchDinosaur(slug)
      .then((dino) => {
        if (!active) return
        if (!dino) setError(new Error('Aquest dinosaure no existeix.'))
        else setForm(toForm(dino))
      })
      .catch((err) => active && setError(err))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [slug, isEdit])

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function setLocaleField(lang, name, value) {
    setForm((prev) => ({ ...prev, i18n: { ...prev.i18n, [lang]: { ...prev.i18n[lang], [name]: value } } }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = toPayload(form)
      if (isEdit) {
        await updateDinosaur(slug, payload)
      } else {
        await createDinosaur(payload)
      }
      navigate('/admin')
    } catch (err) {
      setError(err)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="container section"><p className="empty">Carregant…</p></div>

  return (
    <div className="container section admin-form-page">
      <div className="breadcrumb">
        <Link to="/admin">Administració</Link>
        <span>/</span>
        <span>{isEdit ? `Edita ${form.name || slug}` : 'Nou dinosaure'}</span>
      </div>

      <h1>{isEdit ? 'Edita el dinosaure' : 'Crea un dinosaure'}</h1>

      {error && <div className="admin-error">{error.message}</div>}

      <form className="admin-form" onSubmit={onSubmit}>
        <fieldset className="form-section">
          <legend>Dades generals</legend>
          <div className="form-grid">
            <label className="field">
              <span>Slug *</span>
              <input
                className="input" required value={form.slug}
                onChange={(e) => setField('slug', e.target.value)}
                pattern="[a-z0-9-]+" disabled={isEdit}
                placeholder="tyrannosaurus-rex"
              />
              <small className="muted">Només minúscules, números i guions. No es pot canviar després.</small>
            </label>
            <label className="field">
              <span>Nom *</span>
              <input className="input" required value={form.name} onChange={(e) => setField('name', e.target.value)} />
            </label>
            <label className="field">
              <span>Espècie *</span>
              <input className="input" required value={form.species} onChange={(e) => setField('species', e.target.value)} placeholder="Tyrannosaurus rex" />
            </label>
            <label className="field">
              <span>Taxonomia *</span>
              <input className="input" required value={form.taxonomy} onChange={(e) => setField('taxonomy', e.target.value)} placeholder="Theropoda · Tyrannosauridae" />
            </label>
            <label className="field">
              <span>Dieta *</span>
              <select className="input" value={form.diet} onChange={(e) => setField('diet', e.target.value)}>
                {DIETS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Emoji *</span>
              <input className="input" required value={form.emoji} onChange={(e) => setField('emoji', e.target.value)} maxLength={4} />
            </label>
            <label className="field">
              <span>Color</span>
              <input type="color" className="input input-color" value={form.color} onChange={(e) => setField('color', e.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Estadístiques</legend>
          <div className="form-grid">
            <label className="field">
              <span>Llargada (m) *</span>
              <input type="number" step="0.1" min="0" className="input" required value={form.length} onChange={(e) => setField('length', e.target.value)} />
            </label>
            <label className="field">
              <span>Alçada (m) *</span>
              <input type="number" step="0.1" min="0" className="input" required value={form.height} onChange={(e) => setField('height', e.target.value)} />
            </label>
            <label className="field">
              <span>Pes (kg) *</span>
              <input type="number" step="1" min="0" className="input" required value={form.weight} onChange={(e) => setField('weight', e.target.value)} />
            </label>
            <label className="field">
              <span>Velocitat (km/h) *</span>
              <input type="number" step="0.1" min="0" className="input" required value={form.speed} onChange={(e) => setField('speed', e.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset className="form-section">
          <legend>Contingut per idioma</legend>
          <div className="picker">
            {LANGS.map((l) => (
              <button
                key={l.code} type="button"
                className={`picker-item ${activeLang === l.code ? 'picker-active' : ''}`}
                onClick={() => setActiveLang(l.code)}
              >
                {l.flag} {l.label}
              </button>
            ))}
          </div>

          {LANGS.map((l) => (
            <div key={l.code} hidden={activeLang !== l.code} className="form-grid">
              <label className="field">
                <span>Etimologia</span>
                <input className="input" value={form.i18n[l.code].etymology} onChange={(e) => setLocaleField(l.code, 'etymology', e.target.value)} />
              </label>
              <label className="field">
                <span>Període</span>
                <input className="input" value={form.i18n[l.code].period} onChange={(e) => setLocaleField(l.code, 'period', e.target.value)} />
              </label>
              <label className="field">
                <span>Època</span>
                <input className="input" value={form.i18n[l.code].epoch} onChange={(e) => setLocaleField(l.code, 'epoch', e.target.value)} />
              </label>
              <label className="field">
                <span>Localització</span>
                <input className="input" value={form.i18n[l.code].location} onChange={(e) => setLocaleField(l.code, 'location', e.target.value)} />
              </label>
              <label className="field field-full">
                <span>Descripció</span>
                <textarea className="input textarea" rows={4} value={form.i18n[l.code].description} onChange={(e) => setLocaleField(l.code, 'description', e.target.value)} />
              </label>
              <label className="field field-full">
                <span>Fets (un per línia)</span>
                <textarea className="input textarea" rows={4} value={form.i18n[l.code].facts} onChange={(e) => setLocaleField(l.code, 'facts', e.target.value)} />
              </label>
            </div>
          ))}
        </fieldset>

        <div className="form-actions">
          <Link to="/admin" className="btn btn-ghost">Cancel·la</Link>
          <button type="submit" className="btn" disabled={saving}>
            {saving ? 'Desant…' : isEdit ? 'Desa els canvis' : 'Crea el dinosaure'}
          </button>
        </div>
      </form>
    </div>
  )
}
