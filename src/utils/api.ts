import type {
  GameDetail,
  GamesResponse,
  GenresResponse,
  PlatformsResponse,
} from '../types/rawg'

const API_URL = 'https://api.rawg.io/api'
const NETWORK_ERROR = 'No se pudo conectar con RAWG. Revisa la conexión o la clave.'

function handleFetchError(error: Error): never {
  if (error instanceof TypeError) {
    throw new Error(NETWORK_ERROR)
  }
  throw error
}

export function getGames(): Promise<GamesResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/games?key=${key}&page_size=40`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Error ${response.status} al cargar los juegos`)
      }
      return response.json()
    })
    .catch(handleFetchError)
}

export function getGenres(): Promise<GenresResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/genres?key=${key}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Error ${response.status} al cargar los géneros`)
      }
      return response.json()
    })
    .catch(handleFetchError)
}

export function getPlatforms(): Promise<PlatformsResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/platforms/lists/parents?key=${key}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Error ${response.status} al cargar las plataformas`)
      }
      return response.json()
    })
    .catch(handleFetchError)
}

export function getGameDetail(id: number): Promise<GameDetail> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/games/${id}?key=${key}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Error ${response.status} al cargar el detalle del juego`)
      }
      return response.json()
    })
    .catch(handleFetchError)
}
