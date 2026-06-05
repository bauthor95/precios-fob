# Precios FOB

Plataforma de transparencia que compara el **costo teórico de importar y nacionalizar**
un producto (FOB + flete/seguro + aranceles + tasa estadística + IVA, al tipo de cambio
actual) contra el **precio de góndola** en Argentina. La diferencia es la **brecha**.

Stack: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind · Prisma · Postgres (Neon).

## Qué incluye

- **Ranking** (`/`) — productos ordenados por brecha, de mayor a menor.
- **Ficha de producto** (`/producto/[slug]`) — desglose completo del costo de importación
  y la normativa aplicable (SENASA, ANMAT/INAL, etc.).
- **Metodología** (`/metodologia`) — cómo se calcula la brecha y sus limitaciones.
- **Panel de carga** (`/admin`) — alta/edición/baja de productos, protegido por contraseña.
- Espacios de **publicidad** (no AdSense) listos para integrar.

Datos de arranque: alimentos secos (arroz jazmín, lentejas, garbanzos, porotos, azúcar, café).

## Puesta en marcha local

```bash
npm install
cp .env.example .env      # completar DATABASE_URL y ADMIN_PASSWORD
npm run db:push           # crea las tablas en Neon
npm run db:seed           # carga los productos iniciales
npm run dev               # http://localhost:3000
```

## 1) Base de datos en Neon

1. Crear un proyecto en https://console.neon.tech
2. Copiar la **connection string** (pooled) y pegarla en `DATABASE_URL`.
3. Elegir una contraseña para `ADMIN_PASSWORD` (acceso al panel `/admin`).

## 2) Subir a GitHub

El repo ya está conectado a Vercel. Desde la carpeta del proyecto:

```bash
git init
git add .
git commit -m "MVP Precios FOB"
git branch -M main
git remote add origin <URL-de-tu-repo>   # si aún no está
git push -u origin main
```

## 3) Deploy en Vercel

1. En el proyecto de Vercel → **Settings → Environment Variables**, cargar:
   - `DATABASE_URL` (la de Neon)
   - `ADMIN_PASSWORD`
2. Vercel detecta Next.js y corre `npm run build` (incluye `prisma generate`).
3. Tras el primer deploy, ejecutar una vez la migración y el seed contra Neon:

```bash
# localmente, con el DATABASE_URL de producción en tu .env
npm run db:push
npm run db:seed
```

> Las páginas públicas son `force-dynamic`: leen la base en cada request, así que el
> build de Vercel **no necesita** conexión a la base. La base solo se usa en runtime.

## Cómo se calcula la brecha

```
CIF        = FOB + flete/seguro
+ Arancel  = CIF × arancel%
+ Tasa     = CIF × tasa_estadística%   (3%)
base IVA   = CIF + arancel + tasa
+ IVA      = base IVA × 21%
total USD  = base IVA + IVA
teórico ARS= total USD × tipo_de_cambio
brecha %   = (precio_góndola / teórico_ARS − 1) × 100
```

Toda la lógica vive en `src/lib/calc.ts`. El tipo de cambio y los porcentajes se editan
por producto desde `/admin`.

## Estructura

```
prisma/schema.prisma      Modelos Product + ImportRegulation
prisma/seed.ts            Datos iniciales (alimentos secos)
src/lib/calc.ts           Cálculo de la brecha
src/lib/prisma.ts         Cliente Prisma (singleton)
src/app/page.tsx          Ranking
src/app/producto/[slug]   Ficha
src/app/metodologia        Metodología
src/app/admin              Panel de carga (cliente)
src/app/api/products       API: GET / POST / DELETE (POST y DELETE requieren contraseña)
```
