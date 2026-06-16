# Posada en marxa

Guia per arrencar el projecte en local. El sistema té tres peces: la **base de
dades** (PostgreSQL), el **servidor backend** (FastAPI) i el **frontend**
(React + Vite). El frontend recupera els dinosaures del backend, així que el
servidor ha d'estar en marxa per veure dades.

## Requisits

- [Node.js](https://nodejs.org) 18+ i npm (frontend)
- [Docker](https://www.docker.com) **o bé** Python 3.11+ i un PostgreSQL (backend)

---

## 1. Arrencar el servidor backend

### Opció A — Docker (recomanat)

Aixeca PostgreSQL i l'API alhora; la base de dades es crea i s'omple sola amb
les dades inicials:

```bash
cd backend
docker compose up --build
```

- API: `http://localhost:8000`
- Documentació interactiva (Swagger): `http://localhost:8000/docs`
- PostgreSQL: `localhost:5432` (usuari `dino`, contrasenya `dino`, base `dinosaures`)

Per aturar-ho: `Ctrl+C`, o des d'una altra terminal `docker compose down`
(afegeix `-v` per esborrar també les dades de PostgreSQL).

### Opció B — Local (sense Docker)

Necessites un PostgreSQL en marxa. Pots aixecar-ne només la base de dades amb
`docker compose up db`, o fer servir una instància pròpia.

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env            # ajusta DATABASE_URL si cal
python -m app.seed              # crea les taules i carrega les dades inicials
uvicorn app.main:app --reload   # arrenca el servidor a http://localhost:8000
```

> El paràmetre `--reload` recarrega el servidor automàticament en desar canvis
> (mode desenvolupament). En producció, treu-lo o fes servir `gunicorn`.

### Comprovar que el servidor respon

```bash
curl http://localhost:8000/health          # {"status":"ok"}
curl http://localhost:8000/api/dinosaurs   # llista de dinosaures
```

---

## 2. Arrencar el frontend

A l'arrel del projecte:

```bash
npm install
cp .env.example .env    # VITE_API_URL=http://localhost:8000 (valor per defecte)
npm run dev             # servidor de Vite a http://localhost:5173
```

Obre `http://localhost:5173` al navegador. Si el backend no està en marxa, les
pàgines mostraran un missatge d'error de càrrega.

---

## Resum de ports i ordre d'arrencada

| Peça             | Port   | Com s'arrenca                          |
|------------------|--------|----------------------------------------|
| PostgreSQL       | `5432` | `docker compose up db` (o pròpia)      |
| Servidor backend | `8000` | `docker compose up` / `uvicorn ...`    |
| Frontend (Vite)  | `5173` | `npm run dev`                          |

Ordre recomanat: **base de dades → backend → frontend**. Amb `docker compose up`
les dues primeres s'aixequen juntes i en el mateix ordre.

---

## Variables d'entorn

**Backend** (`backend/.env`, vegeu `backend/.env.example`):

| Variable          | Per defecte                                               | Descripció                                  |
|-------------------|-----------------------------------------------------------|---------------------------------------------|
| `DATABASE_URL`    | `postgresql+psycopg://dino:dino@localhost:5432/dinosaures`| Cadena de connexió a PostgreSQL             |
| `CORS_ORIGINS`    | `http://localhost:5173,http://127.0.0.1:5173`             | Orígens del frontend permesos               |
| `SEED_ON_STARTUP` | `true`                                                    | Carrega les dades inicials si la taula és buida |

**Frontend** (`.env` a l'arrel, vegeu `.env.example`):

| Variable        | Per defecte               | Descripció                  |
|-----------------|---------------------------|-----------------------------|
| `VITE_API_URL`  | `http://localhost:8000`   | URL base del servidor backend |

---

Per a més detall sobre l'arquitectura i com hi connecta el frontend, consulta
[backend.md](backend.md). Referència completa del backend a
[../backend/README.md](../backend/README.md).
