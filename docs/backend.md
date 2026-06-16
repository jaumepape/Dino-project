# Connexió amb el backend extern

Aquesta web ha passat de servir els dinosaures des d'un fitxer estàtic
(`src/data/dinosaurs.js`) a recuperar-los d'un **backend extern**: una API REST en
**Python + FastAPI** amb les dades desades a **PostgreSQL**.

```
┌─────────────────┐      HTTP /api/dinosaurs       ┌──────────────────┐      SQL      ┌──────────────┐
│  Frontend       │ ─────────────────────────────► │  Backend FastAPI │ ────────────► │  PostgreSQL  │
│  (React + Vite) │ ◄───────────── JSON ─────────── │  (uvicorn)       │ ◄──────────── │              │
└─────────────────┘                                 └──────────────────┘               └──────────────┘
```

El codi del backend viu a la carpeta [`backend/`](../backend/README.md).

## Posar-ho en marxa

### 1. Arrenca el backend i la base de dades

La via més ràpida és Docker (aixeca PostgreSQL + l'API i carrega les dades inicials):

```bash
cd backend
docker compose up --build
```

L'API queda disponible a `http://localhost:8000` (documentació interactiva a
`http://localhost:8000/docs`). Per a l'arrencada manual sense Docker, consulta el
[README del backend](../backend/README.md).

### 2. Configura l'URL de l'API al frontend

El frontend llegeix l'URL del backend de la variable d'entorn `VITE_API_URL`:

```bash
# a l'arrel del projecte
cp .env.example .env
```

```env
# .env
VITE_API_URL=http://localhost:8000
```

Si no es defineix, el client usa `http://localhost:8000` per defecte (vegeu
[`src/api/client.js`](../src/api/client.js)). Per apuntar a un backend desplegat,
canvia el valor per l'URL pública (p. ex. `https://api.facts.app`).

### 3. Arrenca el frontend

```bash
npm install
npm run dev
```

## Com hi connecta el frontend

| Peça                                | Responsabilitat                                                        |
|-------------------------------------|------------------------------------------------------------------------|
| `src/api/client.js`                 | `fetch` cap a l'API (lectura i escriptura); resol l'URL base i gestiona els errors HTTP |
| `src/hooks/useDinosaurs.js`         | Hooks `useDinosaurs()` i `useDinosaur(slug)` amb estats loading/error   |
| `pages/Home`, `Encyclopedia`, `Comparison`, `DinosaurDetail` | Consumeixen els hooks en comptes d'importar el fitxer estàtic |
| `pages/admin/AdminList`, `AdminForm` | Panell d'administració: creen, editen i eliminen dinosaures (vegeu [admin.md](admin.md)) |

Els endpoints consumits són:

- `GET /api/dinosaurs` — llista completa (Home, Enciclopèdia, Comparativa)
- `GET /api/dinosaurs/{slug}` — fitxa individual (Detall del dinosaure)
- `POST /api/dinosaurs` — crea un dinosaure (panell d'administració)
- `PUT /api/dinosaurs/{slug}` — actualitza un dinosaure (panell d'administració)
- `DELETE /api/dinosaurs/{slug}` — elimina un dinosaure (panell d'administració)

Les respostes JSON de lectura tenen exactament la mateixa forma que tenia el fitxer
estàtic, de manera que els components no han hagut de canviar com pinten les dades,
només d'on les obtenen. Les operacions d'escriptura les fa el [panell
d'administració](admin.md), que no té autenticació.

## CORS

El backend només accepta peticions dels orígens declarats a `CORS_ORIGINS`
(per defecte `http://localhost:5173`, el servidor de Vite). Si despleguis el
frontend en un altre domini, afegeix-lo a aquesta variable al backend.

## Producció

- Desplega el backend (Docker, o `uvicorn`/`gunicorn` darrere d'un proxy invers).
- Apunta `DATABASE_URL` a la teva instància de PostgreSQL gestionada.
- Defineix `VITE_API_URL` a l'URL pública de l'API **abans** de fer `npm run build`
  (Vite incrusta les variables `VITE_*` en temps de compilació).
- Afegeix el domini del frontend a `CORS_ORIGINS` del backend.
