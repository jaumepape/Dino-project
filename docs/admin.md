# Panell d'administració

**URL:** `/admin` (i `/admin/new`, `/admin/{slug}/edit`)

## Descripció general

Interfície interna per gestionar el contingut de l'enciclopèdia: crear, editar i
eliminar dinosaures directament contra l'API del backend. **No té cap capa
d'autenticació** — qualsevol persona amb accés a l'URL pot fer-hi canvis.

> ⚠️ Com que és obert, aquest panell només s'hauria d'exposar en entorns de
> confiança (local o intranet), no en una desplegament públic. Vegeu
> [Seguretat](#seguretat).

## Pàgines

| Ruta | Fitxer | Funció |
|------|--------|--------|
| `/admin` | [`src/pages/admin/AdminList.jsx`](../src/pages/admin/AdminList.jsx) | Taula de tots els dinosaures amb accions |
| `/admin/new` | [`src/pages/admin/AdminForm.jsx`](../src/pages/admin/AdminForm.jsx) | Formulari de creació |
| `/admin/{slug}/edit` | [`src/pages/admin/AdminForm.jsx`](../src/pages/admin/AdminForm.jsx) | Formulari d'edició (mateix component) |

S'hi accedeix des de l'enllaç **Admin** del peu de pàgina.

## Llista (`/admin`)

Mostra una taula amb emoji, nom, slug, espècie, dieta, llargada i pes de cada
dinosaure, més:

- **+ Nou dinosaure** → `/admin/new`
- **Edita** per fila → `/admin/{slug}/edit`
- **Elimina** per fila → demana confirmació i fa `DELETE`; la fila desapareix sense
  recarregar la pàgina.

## Formulari (`/admin/new` i `/admin/{slug}/edit`)

El mateix component serveix per crear i editar. S'organitza en tres blocs:

1. **Dades generals:** slug, nom, espècie, taxonomia, dieta (selector
   carnivore/herbivore/omnivore), emoji i color.
2. **Estadístiques:** llargada, alçada, pes i velocitat (numèrics).
3. **Contingut per idioma:** pestanyes per a anglès, català i castellà; cada idioma
   té etimologia, període, època, localització, descripció i *fets*. Els fets
   s'editen com a text lliure (**un per línia**) i es converteixen a una llista en
   desar.

Detalls de comportament:

- En **crear**, el slug és obligatori i només admet minúscules, números i guions
  (`[a-z0-9-]+`).
- En **editar**, el camp slug es mostra **deshabilitat**: és la clau del registre i
  el backend no permet canviar-lo (no és al `DinosaurUpdate`).
- En desar correctament, redirigeix a `/admin`. Si l'API retorna un error (p. ex.
  un slug duplicat, HTTP 409), es mostra el missatge `detail` del backend a dalt
  del formulari.

## Endpoints utilitzats

El panell consumeix els endpoints d'escriptura de l'API a través de
[`src/api/client.js`](../src/api/client.js):

| Acció | Funció del client | Petició |
|-------|-------------------|---------|
| Crear | `createDinosaur(data)` | `POST /api/dinosaurs` |
| Editar | `updateDinosaur(slug, data)` | `PUT /api/dinosaurs/{slug}` |
| Eliminar | `deleteDinosaur(slug)` | `DELETE /api/dinosaurs/{slug}` |

Vegeu el detall del backend a [backend.md](backend.md).

## Seguretat

No hi ha autenticació, autorització ni CSRF. Recomanacions si s'ha de desplegar:

- Mantenir-lo darrere d'una xarxa privada / VPN, o protegir `/admin` amb el proxy
  invers (p. ex. *basic auth* a nginx).
- No afegir l'origen públic del frontend a `CORS_ORIGINS` si no cal escriptura
  pública.
- A llarg termini, afegir una capa d'autenticació al backend per als mètodes
  `POST`/`PUT`/`DELETE`.
