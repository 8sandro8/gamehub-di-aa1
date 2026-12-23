import type {
  GameDetail,
  GamesResponse,
  GenresResponse,
  PlatformsResponse,
} from '../types/rawg'

const API_URL = 'https://api.rawg.io/api'
const MISSING_KEY_ERROR = 'Falta la clave de RAWG (VITE_RAWG_KEY). Revisa el README para crear el archivo .env.'
const NETWORK_ERROR = 'No se pudo conectar con RAWG. Revisa la conexión o la clave.'

// Función privada: comprueba la clave, hace el fetch y unifica los errores
function request<T>(path: string, errorText: string): Promise<T> {
  const key = import.meta.env.VITE_RAWG_KEY
  if (!key) {
    return Promise.reject(new Error(MISSING_KEY_ERROR))
  }

  const separator = path.includes('?') ? '&' : '?'
  return fetch(`${API_URL}${path}${separator}key=${key}`)
    .then((response) => {
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('No se ha encontrado lo que buscas.')
        }
        throw new Error(`Error ${response.status} ${errorText}. Revisa la clave de RAWG o inténtalo más tarde.`)
      }
      return response.json()
    })
    .catch((error) => {
      if (error instanceof TypeError) {
        throw new Error(NETWORK_ERROR)
      }
      throw error
    })
}

export function getGames(): Promise<GamesResponse> {
  return request<GamesResponse>('/games?page_size=40', 'al cargar los juegos')
}

export function getGenres(): Promise<GenresResponse> {
  return request<GenresResponse>('/genres', 'al cargar los géneros')
}

export function getPlatforms(): Promise<PlatformsResponse> {
  return request<PlatformsResponse>('/platforms/lists/parents', 'al cargar las plataformas')
}

export function getGameDetail(id: number): Promise<GameDetail> {
  return request<GameDetail>(`/games/${id}`, 'al cargar el detalle del juego')
}
