export interface Genre {
  id: number
  name: string
}

export interface Platform {
  id: number
  name: string
}

export interface ParentPlatform {
  platform: Platform
}

export interface Game {
  id: number
  name: string
  background_image: string | null
  released: string | null
  rating: number
  genres: Genre[]
  parent_platforms: ParentPlatform[]
}

export interface Developer {
  id: number
  name: string
}

export interface Tag {
  id: number
  name: string
}

export interface GameDetail extends Game {
  description_raw: string
  website: string | null
  developers: Developer[]
  tags: Tag[]
}

export interface GamesResponse {
  results: Game[]
}

export interface GenresResponse {
  results: Genre[]
}

export interface PlatformsResponse {
  results: Platform[]
}
