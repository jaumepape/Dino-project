// Client de l'API de dinosaures. L'URL base es configura amb VITE_API_URL
// (vegeu .env.example); per defecte apunta al backend FastAPI local.

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

async function request(path) {
  const res = await fetch(`${API_URL}${path}`)
  if (!res.ok) {
    throw new Error(`Error de l'API (${res.status}) en ${path}`)
  }
  return res.json()
}

// Llista tots els dinosaures.
export function fetchDinosaurs() {
  return request('/api/dinosaurs')
}

// Obté un dinosaure pel seu slug. Retorna null si no existeix (404).
export async function fetchDinosaur(slug) {
  const res = await fetch(`${API_URL}/api/dinosaurs/${encodeURIComponent(slug)}`)
  if (res.status === 404) return null
  if (!res.ok) {
    throw new Error(`Error de l'API (${res.status}) en /api/dinosaurs/${slug}`)
  }
  return res.json()
}
