import type {
  GameDetail,
  GamesResponse,
  GenresResponse,
  PlatformsResponse,
} from '../types/rawg'

const API_URL = 'https://api.rawg.io/api'

export function getGames(): Promise<GamesResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/games?key=${key}&page_size=40`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error ${response.status} al cargar los juegos`)
    }
    return response.json()
  })
}

export function getGenres(): Promise<GenresResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/genres?key=${key}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error ${response.status} al cargar los géneros`)
    }
    return response.json()
  })
}

export function getPlatforms(): Promise<PlatformsResponse> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/platforms/lists/parents?key=${key}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error ${response.status} al cargar las plataformas`)
    }
    return response.json()
  })
}

export function getGameDetail(id: number): Promise<GameDetail> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error('Falta la variable VITE_RAWG_KEY en el archivo .env'))
  }

  return fetch(`${API_URL}/games/${id}?key=${key}`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error ${response.status} al cargar el detalle del juego`)
    }
    return response.json()
  })
}
