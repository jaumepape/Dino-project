# API de dinosaures · Facts.app

Backend en **Python + FastAPI** que serveix els dinosaures des d'una base de dades
**PostgreSQL**. Substitueix el fitxer estàtic `src/data/dinosaurs.js` del frontend.

## Estructura

```
backend/
├── app/
│   ├── main.py            # App FastAPI, CORS, arrencada (crea taules + seed)
│   ├── config.py          # Configuració via variables d'entorn (.env)
│   ├── database.py        # Motor i sessió de SQLAlchemy
│   ├── models.py          # Model ORM Dinosaur (i18n com a JSONB)
│   ├── schemas.py         # Esquemes Pydantic (validació i serialització)
│   ├── crud.py            # Operacions de base de dades
│   ├── seed.py            # Càrrega inicial des de seed_data.json
│   └── routers/
│       └── dinosaurs.py   # Endpoints REST /api/dinosaurs
├── seed_data.json         # 10 dinosaures inicials (generat des del frontend)
├── requirements.txt
├── Dockerfile
└── docker-compose.yml     # PostgreSQL + API
```

## Opció A — Docker (recomanat)

Aixeca PostgreSQL i l'API alhora. La base de dades es crea i s'omple sola:

```bash
cd backend
docker compose up --build
```

L'API queda a `http://localhost:8000` i la documentació interactiva a
`http://localhost:8000/docs`.

## Opció B — Local

Necessites un PostgreSQL en marxa. Pots aixecar-ne només la base de dades amb
`docker compose up db`, o usar-ne un de propi.

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env          # ajusta DATABASE_URL si cal
python -m app.seed            # crea les taules i carrega les dades
uvicorn app.main:app --reload # arrenca l'API a http://localhost:8000
```

## Variables d'entorn

| Variable          | Per defecte                                              | Descripció                                  |
|-------------------|----------------------------------------------------------|---------------------------------------------|
| `DATABASE_URL`    | `postgresql+psycopg://dino:dino@localhost:5432/dinosaures`| Cadena de connexió a PostgreSQL             |
| `CORS_ORIGINS`    | `http://localhost:5173,http://127.0.0.1:5173`            | Orígens del frontend permesos (separats per comes) |
| `SEED_ON_STARTUP` | `true`                                                   | Carrega `seed_data.json` si la taula és buida |

## Endpoints

| Mètode   | Ruta                    | Descripció                          |
|----------|-------------------------|-------------------------------------|
| `GET`    | `/api/dinosaurs`        | Llista tots els dinosaures          |
| `GET`    | `/api/dinosaurs/{slug}` | Obté un dinosaure pel seu slug      |
| `POST`   | `/api/dinosaurs`        | Crea un dinosaure                   |
| `PUT`    | `/api/dinosaurs/{slug}` | Actualitza un dinosaure (parcial)   |
| `DELETE` | `/api/dinosaurs/{slug}` | Esborra un dinosaure                |
| `GET`    | `/health`               | Comprovació de salut                |

> ⚠️ Els endpoints d'escriptura (`POST`/`PUT`/`DELETE`) **no tenen autenticació**.
> El [panell d'administració](../docs/admin.md) del frontend els consumeix
> directament, així que cal protegir l'API (xarxa privada, proxy invers o
> autenticació) abans d'exposar-la públicament.

## Model de dades

Els camps compartits entre idiomes són columnes (`slug`, `name`, `species`,
`taxonomy`, `diet`, `length`, `height`, `weight`, `speed`, `emoji`, `color`).
El contingut localitzat es desa en una columna `JSONB` anomenada `i18n` amb la
forma `{ "en": {...}, "ca": {...}, "es": {...} }`, idèntica a la que consumeix el
frontend. Cada entrada conté `etymology`, `period`, `epoch`, `location`,
`description` i `facts`.

## Recarregar les dades

```bash
python -m app.seed --force   # esborra i torna a inserir tots els dinosaures
```
