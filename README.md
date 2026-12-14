# Qué hay en mi negocio

Web para que los negocios de una zona publiquen la mercancía que tienen hoy,
y los clientes busquen un producto (ej. **pollo**) y vean qué negocios lo tienen,
con su ficha, contacto, ubicación y fotos.

- Zona inicial piloto: **La Sierpe**
- Stack elegido: **Next.js + PostgreSQL**, un solo despliegue Docker en Coolify
- Clientes: pueden entrar **como invitados** o crear cuenta
- Negocios: se registran solos, crean su negocio con un **wizard** y lo gestionan desde un **panel**

> Estado actual: **Fase 0/1 — esqueleto navegable** (home, buscador, ficha de
> negocio, selector cliente/negocio, wizard y panel como interfaz).
> Los datos de demostración viven en `src/lib/demo-data.ts` y se repetirán
> como seed en Postgres (`prisma/seed.mjs`). La siguiente fase conecta
> Prisma/Auth reales (ver roadmap al final).

## Paso a paso

### 0. Decisiones (ya tomadas)

| Tema | Decisión |
|---|---|
| Stack | Next.js (App Router) + Prisma + PostgreSQL, Docker |
| Acceso negocios | Registro libre → wizard de creación → panel propio |
| Acceso clientes | Invitado (sin cuenta) o cuenta opcional |
| Roles | `CLIENTE` / `NEGOCIO` se eligen al entrar |
| v1 incluye | Buscador por producto, ficha con WhatsApp/horario/dirección, fotos, categorías, ubicación/mapa |
| Zona piloto | La Sierpe |
| Despliegue | Coolify con `docker-compose.yml` (app + Postgres) |

### 1. Instalar herramientas en tu PC (Linux Mint / Ubuntu)

Este PC aún no tiene Node ni Docker (comprobado el 2026-12-14). Instala:

```bash
# Node 22 (necesario para desarrollar)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v

# Docker (para la Postgres en local y para acercarte a Coolify)
sudo apt install -y docker.io docker-compose-v2
sudo usermod -aG docker $USER   # cierra sesión y vuelve a entrar
docker -v
```

Alternativa sin Docker en local: usa una Postgres remota (la de tu Coolify)
y pon su URL en `.env` como `DATABASE_URL`.

### 2. Levantar el proyecto en local

```bash
cd "/home/geoliz/Documentos/Que hay en mi negocio"
cp .env.example .env            # revisa contraseñas/DATABASE_URL

# Base de datos local en Docker (solo Postgres)
docker compose up -d db

npm install
npm run db:push                 # crea las tablas desde prisma/schema.prisma
npm run db:seed                 # negocios/productos demo de La Sierpe
npm run dev                     # http://localhost:3000
```

Sin ejecutar la DB todavía también puedes ver la interfaz: las páginas leen
los datos demo de `src/lib/demo-data.ts` (fallback documentado en el código).

### 3. Recorrido de la app

1. `/` — Portada con buscador («¿Qué buscas hoy? Ej. pollo») y categorías.
2. `/buscar?q=pollo` — Negocios/productos que coinciden con la búsqueda.
3. `/negocio/[slug]` — Ficha: productos, horario, dirección, WhatsApp, mapa (OpenStreetMap).
4. `/entrar` — Elegir **Cliente** o **Negocio**.
   - Cliente: «Entrar como invitado» (va directo al buscador) o crear cuenta.
   - Negocio: crear cuenta → wizard.
5. `/registro/negocio` — Wizard en 3 pasos: datos → ubicación/contacto → categorías y primeros productos.
6. `/panel` — Panel del negocio: productos, añadir producto, datos del negocio.

### 4. Publicar en Coolify (tu servidor)

Prerrequisito: repo en GitHub/GitLab con este código (`git init`, primer commit).

1. En Coolify: **New Resource → Docker Compose** (o *Application* con Dockerfile),
   conecta tu repo y selecciona `docker-compose.yml`.
2. Variables de entorno (menú *Environment Variables*):
   - `POSTGRES_PASSWORD` — contraseña fuerte (genera una distinta a la local)
   - `APP_URL` — `https://tu-dominio`
   - Coolify ya inyecta el dominio/puerto; la app escucha en el `3000` interno.
3. **Volumes persistentes**: `pgdata` (Postgres) y `uploads` (fotos). Existen
   ya en el compose. No expongas el puerto de Postgres a internet.
4. Asigna dominio en Coolify → HTTPS automático (Let's Encrypt).
5. **Deploy**. El contenedor hace `prisma db push` al arrancar y levanta la app.
6. Primera vez: desde la terminal del recurso en Coolify ejecuta el seed:
   `npm run db:seed` dentro del contenedor `app` (o déjalo para la fase con
   migrations; ver roadmap).
7. Actualizaciones: `git push` → redespliega en Coolify. Haz backup del
   volumen `pgdata` desde Coolify.

Archivos pensados para Coolify: `Dockerfile`, `docker-compose.yml`, `.env.example`.

### 5. Estructura

```
prisma/schema.prisma      # User(rol), Business, Category, Product
prisma/seed.mjs           # datos demo La Sierpe
src/lib/demo-data.ts      # mismos datos demo para la UI actual
src/app/
  page.tsx                # portada + buscador
  buscar/                 # resultados por producto
  negocio/[slug]/         # ficha del negocio
  entrar/                 # selector Cliente/Negocio (+ invitado)
  registro/negocio/       # wizard de creación
  panel/                  # panel del negocio
docker-compose.yml        # app + Postgres (local y Coolify)
```

### Roadmap

- [x] **Fase 0/1** Esqueleto, diseño, rutas, wizard/panel como interfaz, Docker/Coolify listos
- [ ] **Fase 2** Auth real (email + contraseña, rol cliente/negocio, sesión invitado), Prisma conectado a las páginas
- [ ] **Fase 3** CRUD protegido: el negocio crea/edita productos desde el panel; subida de fotos a volumen `uploads`
- [ ] **Fase 4** Mapa real (coordenadas desde la dirección), filtros por categoría/cercanía, SEO por producto/negocio
- [ ] **Fase 5** Publicar v1 en Coolify con dominio, seed inicial y backup
- [ ] **Fase 6** Moderación/admin, estadísticas de búsquedas, avisos «ya tengo pollo hoy»

## Notas

- Precio: no lo marcaste en v1. El schema deja `price` **opcional** y la UI
  muestra «Precio a consultar» si está vacío. Si no lo quieres, se quita en Fase 2.
- Fotos: campos `imageUrl` preparados; la subida real va en Fase 3.
- Mapa: `latitude/longitude` en el negocio; enlace/embed OpenStreetMap sin API key.
