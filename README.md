# GameHub

Catálogo web de videojuegos hecho con React, TypeScript y la API de RAWG. (en construcción)

## Requisitos

- Node.js 22.23.4
- npm 10.9.9

## Instalación y configuración

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea tu archivo `.env` a partir de `.env.example` y rellena la clave de RAWG:

   ```bash
   cp .env.example .env
   ```

   La variable `VITE_RAWG_KEY` se obtiene gratis en <https://rawg.io/apidocs>. El archivo `.env` no se sube al repositorio.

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
`Falta la variable VITE_RAWG_KEY en el archivo .env`.

Si la clave no es válida o falla la conexión, las funciones rechazan con:
`No se pudo conectar con RAWG. Revisa la conexión o la clave.`.

## Atribución a RAWG

Los datos y las imágenes de videojuegos pertenecen a RAWG (<https://rawg.io/>). La aplicación mostrará el enlace de atribución en el pie de página.
