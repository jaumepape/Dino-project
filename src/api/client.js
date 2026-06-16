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

// Envia una petició amb cos JSON (POST/PUT/DELETE) i retorna el cos de la resposta
// (o null si és buida, com en un 204). Llança un error amb el detail del backend.
async function send(method, path, body) {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    let detail = `Error de l'API (${res.status})`
    try {
      const data = await res.json()
      if (data?.detail) detail = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail)
    } catch {
      // resposta sense cos JSON: conserva el missatge per defecte
    }
    throw new Error(detail)
  }
  return res.status === 204 ? null : res.json()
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

// Crea un dinosaure nou.
export function createDinosaur(data) {
  return send('POST', '/api/dinosaurs', data)
}

// Actualitza un dinosaure existent (el slug no es pot canviar).
export function updateDinosaur(slug, data) {
  return send('PUT', `/api/dinosaurs/${encodeURIComponent(slug)}`, data)
}

// Elimina un dinosaure pel seu slug.
export function deleteDinosaur(slug) {
  return send('DELETE', `/api/dinosaurs/${encodeURIComponent(slug)}`)
}
