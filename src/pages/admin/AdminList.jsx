// Panell d'administració (sense autenticació): llista de dinosaures amb accions
// per crear-ne, editar-ne i eliminar-ne. Consumeix directament l'API del backend.

import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchDinosaurs, deleteDinosaur } from '../../api/client.js'

export default function AdminList() {
  const [dinosaurs, setDinosaurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    fetchDinosaurs()
      .then(setDinosaurs)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  useEffect(load, [load])

  async function onDelete(dino) {
    if (!window.confirm(`Segur que vols eliminar «${dino.name}»? Aquesta acció no es pot desfer.`)) return
    setDeleting(dino.slug)
    try {
      await deleteDinosaur(dino.slug)
      setDinosaurs((prev) => prev.filter((d) => d.slug !== dino.slug))
    } catch (err) {
      window.alert(`No s'ha pogut eliminar: ${err.message}`)
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="container section">
      <header className="admin-head">
        <div>
          <h1>Administració</h1>
          <p className="muted">Gestiona els dinosaures de l'enciclopèdia. Sense autenticació.</p>
        </div>
        <Link to="/admin/new" className="btn">+ Nou dinosaure</Link>
      </header>

      {error ? (
        <div className="admin-error">
          <p>No s'han pogut carregar les dades: {error.message}</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={load}>Torna-ho a provar</button>
        </div>
      ) : loading ? (
        <p className="empty">Carregant…</p>
      ) : dinosaurs.length === 0 ? (
        <p className="empty">Encara no hi ha cap dinosaure. Crea'n un de nou.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th></th>
                <th>Nom</th>
                <th>Slug</th>
                <th>Espècie</th>
                <th>Dieta</th>
                <th className="num">Llargada</th>
                <th className="num">Pes</th>
                <th className="actions">Accions</th>
              </tr>
            </thead>
            <tbody>
              {dinosaurs.map((d) => (
                <tr key={d.slug}>
                  <td className="emoji-cell">{d.emoji}</td>
                  <td><strong>{d.name}</strong></td>
                  <td><code>{d.slug}</code></td>
                  <td className="muted">{d.species}</td>
                  <td><span className="tag tag-ghost">{d.diet}</span></td>
                  <td className="num">{d.length} m</td>
                  <td className="num">{d.weight} kg</td>
                  <td className="actions">
                    <Link to={`/admin/${d.slug}/edit`} className="btn btn-ghost btn-sm">Edita</Link>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(d)}
                      disabled={deleting === d.slug}
                    >
                      {deleting === d.slug ? 'Eliminant…' : 'Elimina'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
