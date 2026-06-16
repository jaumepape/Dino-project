// Hooks de dades que recuperen els dinosaures del backend (en comptes de fitxers estàtics).

import { useEffect, useState } from 'react'
import { fetchDinosaur, fetchDinosaurs } from '../api/client.js'

// Llista completa de dinosaures: { dinosaurs, loading, error }.
export function useDinosaurs() {
  const [dinosaurs, setDinosaurs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchDinosaurs()
      .then((data) => active && setDinosaurs(data))
      .catch((err) => active && setError(err))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  return { dinosaurs, loading, error }
}

// Un sol dinosaure pel seu slug: { dinosaur, loading, error }.
// dinosaur és null quan l'API respon 404 (i loading ja és false).
export function useDinosaur(slug) {
  const [dinosaur, setDinosaur] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    fetchDinosaur(slug)
      .then((data) => active && setDinosaur(data))
      .catch((err) => active && setError(err))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [slug])

  return { dinosaur, loading, error }
}
