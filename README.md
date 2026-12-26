# GameHub

Catálogo web de videojuegos hecho con React, TypeScript y la API de RAWG.

## Funcionalidades

- Catálogo de videojuegos con la API de RAWG.
- Búsqueda por nombre.
- Filtros por género y plataforma, y ordenación.
- Detalle de cada videojuego con reseñas.
- Tema claro y oscuro.
- Reseñas guardadas en el navegador (`localStorage`).
- Imagen opcional en las reseñas subida a Cloudinary.

## Gitflow

El proyecto usa Gitflow: `main` para producción, `develop` para integración, ramas `feature/*` para cada cambio y `release/*` para preparar una versión.

## Requisitos

- Node.js 20.19.0 o superior (desarrollado con 22.23.4; Vite 8.4.5 pide `^20.19.0 || >=22.12.0` y react-router-dom 7.18.8 pide `>=20.0.0`)
- npm 10.9.9 (el que trae Node.js 22.23.4)

## Instalación y configuración

Si tienes el ZIP de la entrega, el archivo `.env` ya viene puesto: haz solo el paso 1 y pasa a **Ejecución**. No copies `.env.example` encima, porque se borrarían las claves. Los pasos 2 y 3 son para quien clona el repositorio.

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea tu archivo `.env` a partir de `.env.example`:

   ```bash
   # Linux / macOS
   cp .env.example .env

   # Windows (CMD)
   copy .env.example .env
   ```

3. Consigue la clave de RAWG (gratis) y pégala en `VITE_RAWG_KEY=` dentro de `.env`:

   1. Entra en <https://rawg.io/apidocs> y pulsa **Get API Key**.
   2. Rellena el formulario (registro o inicio de sesión) para obtenerla.
   3. Copia la clave que aparece en pantalla y pégala en `VITE_RAWG_KEY=` dentro de `.env`.

   El archivo `.env` no se sube al repositorio.

## Ejecución

```bash
npm run dev
```

Abre la URL que muestra Vite en el navegador (normalmente <http://localhost:5173>).

Otros comandos:

```bash
npm run build
npm run lint
npm run preview
```

## Estructura

```text
src/
  components/
  pages/
  types/
  utils/
```

Las llamadas a la API están centralizadas en `src/utils/api.ts`.

## Probar los endpoints de RAWG

Con la clave en `.env` y `npm run dev` en marcha, abre la consola del navegador y ejecuta:

```js
const api = await import('/src/utils/api.ts')
const games = await api.getGames()
console.table(games.results)
console.table((await api.getGenres()).results)
console.table((await api.getPlatforms()).results)
console.log(await api.getGameDetail(games.results[0].id))
```

Si falta `VITE_RAWG_KEY`, las funciones devuelven el error:
`Falta la clave de RAWG (VITE_RAWG_KEY). Revisa el README para crear el archivo .env.`.

Si la clave no es válida o falla la conexión, las funciones rechazan con:
`No se pudo conectar con RAWG. Revisa la conexión o la clave.`.

## Reseñas

En la página de detalle de cada juego se puede publicar una reseña (nombre, email, nota y comentario) que se guarda en el `localStorage` del navegador bajo la clave `gamehub-reviews-<id>`. La reseña puede incluir una imagen opcional (JPG, PNG o WEBP, máximo 5 MB) que se sube a Cloudinary y se guarda como URL.

### Imagen en las reseñas (Cloudinary)

Para activar la subida de imágenes, añade a `.env`:

```bash
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=tu_upload_preset
```

Cómo crear el preset unsigned:

1. Entra en <https://console.cloudinary.com/> y selecciona tu cloud.
2. Ve a **Settings > Upload > Upload presets** y pulsa **Add upload preset**.
3. En **Signing mode** elige **Unsigned** y guarda el preset.
4. Copia el nombre del preset en `VITE_CLOUDINARY_UPLOAD_PRESET` y el cloud name en `VITE_CLOUDINARY_CLOUD_NAME`.

Si faltan esas variables, el formulario de reseñas sigue funcionando sin imagen y avisa de que la subida no está configurada.

## Atribución a RAWG

Los datos y las imágenes de videojuegos pertenecen a RAWG (<https://rawg.io/>). La aplicación muestra el enlace de atribución en el pie de página.
