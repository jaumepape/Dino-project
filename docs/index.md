# Documentació de facts.app

**URL:** https://www.facts.app  
**Descripció general:** The Ultimate Dinosaur Resource — L'enciclopèdia de dinosaures més gran i precisa, amb models 3D, comparatives i dades científiques sobre totes les espècies conegudes.

## Pàgines documentades

| Pàgina | URL | Fitxer |
|--------|-----|--------|
| Inici | `/` | [home.md](home.md) |
| Enciclopèdia | `/encyclopedia` | [encyclopedia.md](encyclopedia.md) |
| Comparativa | `/comparison` | [comparison.md](comparison.md) |
| Pàgines individuals de dinosaures | `/dinosaur/{nom}` | [dinosaur-pages.md](dinosaur-pages.md) |
| Termes de servei | `/legal/terms-of-service` | [legal.md](legal.md) |
| Panell d'administració (sense autenticació) | `/admin` | [admin.md](admin.md) |

## Arquitectura i posada en marxa

| Tema | Fitxer |
|------|--------|
| **Com arrencar el servidor i el projecte en local** | [posada-en-marxa.md](posada-en-marxa.md) |
| Connexió amb el backend extern (FastAPI + PostgreSQL) | [backend.md](backend.md) |

## Resum tècnic

- La web bloqueja la recuperació automàtica de contingut (HTTP 403)
- Tot el contingut és públic i accessible lliurement, sense registre ni comptes d'usuari
- Web multilingüe: anglès, català i castellà (selector d'idioma a la capçalera, amb detecció automàtica i persistència)
- Tema clar/fosc commutable des de la capçalera (respecta la preferència del sistema i es conserva entre sessions)
- Ofereix models 3D científicament precisos de dinosaures
- Inclou un panell d'administració sense autenticació (`/admin`) per crear, editar i eliminar dinosaures (vegeu [admin.md](admin.md))
