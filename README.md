# EcoEnergetic: tienda con API y React (EA3)

Tienda en línea de equipos que ahorran energía, frente al alza del precio de la energía por El Niño 2026.
Evidencia de Aprendizaje 3 · Ingeniería Web I · IU Digital de Antioquia · 2026-2.
Desarrollada de forma individual por Sebastian Rua Pulgarin.

La aplicación tiene dos partes en este mismo repositorio:

| Carpeta | Qué es | Tecnologías | Puerto |
|---|---|---|---|
| `api/` | El backend: una API organizada en 3 capas (rutas, servicios y repositorio) | Node.js, Express y SQLite (`node:sqlite`) | 3001 |
| `front/` | El frontend: la tienda que ve el usuario | React y Next.js 16.4.6 (exportación estática) | 3000 |

Los archivos de la raíz (`index.html`, `catalogo.html`, `css/`, `scss/`, `js/`...) son la versión de la Evidencia 2, que quedó marcada con la tag `ea2`.

## Requisitos

- Node.js 22 o superior (`node -v`).
- No se usa Docker: todo se ejecuta con Node.js en el computador.

## 1. Instalar y prender la API

En una terminal:

```
cd api
npm install          # instala Express y cors
npm run crear-bd     # crea api/datos/tienda.db con las tablas y los 10 productos
npm run dev          # prende la API en http://localhost:3001
```

La base de datos (`api/datos/tienda.db`) no se sube al repositorio: se crea con `npm run crear-bd`. Ese mismo comando la deja otra vez con los 10 productos iniciales.

### Endpoints

| Método | Ruta | Qué hace | Códigos |
|---|---|---|---|
| GET | `/api/productos` | Lista los productos (filtro opcional `?categoria=solar`) | 200, 400 |
| GET | `/api/productos/:id` | Un producto | 200, 404 |
| POST | `/api/productos` | Crea un producto, con validación | 201, 400 |
| PUT | `/api/productos/:id` | Modifica un producto | 200, 400, 404 |
| DELETE | `/api/productos/:id` | Borra un producto | 200, 404 |
| POST | `/api/pedidos` | Guarda un pedido con los productos del carrito | 201, 400 |
| GET | `/api/pedidos` | Lista los pedidos | 200 |

Las pruebas de todos los endpoints, incluidos los errores, están en `api/pruebas.http` (extensión REST Client de VS Code).

## 2. Instalar y prender el frontend

En una segunda terminal (la API debe seguir prendida en la primera):

```
cd front
npm install          # instala Next.js y React con las versiones exactas de package.json
npm run dev          # prende el frontend en http://localhost:3000
```

Páginas: inicio (`/`), catálogo con filtros y carrito (`/catalogo`) y administración (`/admin`).

Para generar la versión estática (HTML, CSS y JavaScript, sin servidor de Next.js):

```
npm run build        # crea la carpeta front/out/
```

## 3. Seguridad de las dependencias

Se ejecutó `npm audit` en las dos carpetas. Resultado de la entrega: **0 vulnerabilidades** en `api/` y en `front/`.

Qué se hizo:

1. El frontend se creó con `next@16.4.3`, la versión de la clase. `npm audit` mostró **1 vulnerabilidad moderada** en Next.js (avisos de seguridad publicados para la línea 16.4).
2. Se actualizó a **`next@16.4.6`**, la versión con los parches, y se fijó la versión exacta en `package.json` (sin `^`), igual que `react` y `react-dom` (`19.2.9`).
3. Se volvió a ejecutar `npm audit`: `found 0 vulnerabilities`.

El frontend no usa Server Actions ni `use cache`: con la exportación estática no los necesita.

## Archivos que no se suben

`node_modules/`, `front/.next/`, `front/out/` y `api/datos/tienda.db` están en `.gitignore`: cada uno se crea con `npm install`, `npm run build` o `npm run crear-bd`.