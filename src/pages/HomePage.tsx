import { useEffect, useState } from 'react'
import ErrorMessage from '../components/ErrorMessage'
import GameCard from '../components/GameCard'
import Loading from '../components/Loading'
import ResultsInfo from '../components/ResultsInfo'
import SearchBar from '../components/SearchBar'
import SelectFilter from '../components/SelectFilter'
import type { SelectOption } from '../components/SelectFilter'
import type { Game, Genre, Platform } from '../types/rawg'
import { getGames, getGenres, getPlatforms } from '../utils/api'

type SortOrder = 'name-asc' | 'name-desc' | 'rating-desc' | 'rating-asc'

const SORT_OPTIONS: SelectOption[] = [
  { value: 'name-asc', label: 'Nombre (A-Z)' },
  { value: 'name-desc', label: 'Nombre (Z-A)' },
  { value: 'rating-desc', label: 'Valoración (mayor a menor)' },
  { value: 'rating-asc', label: 'Valoración (menor a mayor)' },
]

function HomePage() {
  const [games, setGames] = useState<Game[]>([])
  const [genres, setGenres] = useState<Genre[]>([])
  const [platforms, setPlatforms] = useState<Platform[]>([])

  const [loadingGames, setLoadingGames] = useState(true)
  const [loadingGenres, setLoadingGenres] = useState(true)
  const [loadingPlatforms, setLoadingPlatforms] = useState(true)

  const [errorGames, setErrorGames] = useState<string | null>(null)
  const [errorGenres, setErrorGenres] = useState<string | null>(null)
  const [errorPlatforms, setErrorPlatforms] = useState<string | null>(null)

  const [query, setQuery] = useState('')
  const [genreFilter, setGenreFilter] = useState('all')
  const [platformFilter, setPlatformFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('name-asc')

  useEffect(() => {
    getGames()
      .then((data) => {
        setGames(data.results)
        setLoadingGames(false)
      })
      .catch((error: Error) => {
        setErrorGames(error.message)
        setLoadingGames(false)
      })

    getGenres()
      .then((data) => {
        setGenres(data.results)
        setLoadingGenres(false)
      })
      .catch((error: Error) => {
        setErrorGenres(error.message)
        setLoadingGenres(false)
      })

    getPlatforms()
      .then((data) => {
        setPlatforms(data.results)
        setLoadingPlatforms(false)
      })
      .catch((error: Error) => {
        setErrorPlatforms(error.message)
        setLoadingPlatforms(false)
      })
  }, [])

  const normalizedQuery = query.trim().toLowerCase()

  const genreOptions: SelectOption[] = [
    { value: 'all', label: 'Todos los géneros' },
    ...genres.map((genre) => ({ value: String(genre.id), label: genre.name })),
  ]

  const platformOptions: SelectOption[] = [
    { value: 'all', label: 'Todas las plataformas' },
    ...platforms.map((platform) => ({ value: String(platform.id), label: platform.name })),
  ]

  const filteredGames = games.filter((game) => {
    if (genreFilter !== 'all' && !game.genres.map((genre) => String(genre.id)).includes(genreFilter)) {
      return false
    }

    if (
      platformFilter !== 'all' &&
      !game.parent_platforms.map((item) => String(item.platform.id)).includes(platformFilter)
    ) {
      return false
    }

    if (!normalizedQuery) {
      return true
    }

    return game.name.toLowerCase().includes(normalizedQuery)
  })

  const sortedGames = [...filteredGames].sort((gameA, gameB) => {
    if (sortOrder === 'name-asc') {
      return gameA.name.localeCompare(gameB.name)
    }

    if (sortOrder === 'name-desc') {
      return gameB.name.localeCompare(gameA.name)
    }

    if (sortOrder === 'rating-desc') {
      return gameB.rating - gameA.rating
    }

    return gameA.rating - gameB.rating
  })

  const hasFilters = query !== '' || genreFilter !== 'all' || platformFilter !== 'all'

  function clearFilters() {
    setQuery('')
    setGenreFilter('all')
    setPlatformFilter('all')
  }

  return (
    <section className="home">
      <h1>Catálogo de videojuegos</h1>
      <p>Busca por nombre, filtra por género o plataforma y ordena los resultados.</p>

      <section aria-label="Búsqueda y filtros" className="filters">
        <SearchBar value={query} onChange={setQuery} />

        <div className={errorGenres ? 'filter-slot filter-slot-wide' : 'filter-slot'}>
          {loadingGenres ? (
            <Loading message="Cargando géneros..." />
          ) : errorGenres ? (
            <ErrorMessage title="Error al cargar los géneros" message={errorGenres} />
          ) : (
            <SelectFilter
              id="genre-filter"
              label="Género"
              value={genreFilter}
              options={genreOptions}
              onChange={setGenreFilter}
            />
          )}
        </div>

        <div className={errorPlatforms ? 'filter-slot filter-slot-wide' : 'filter-slot'}>
          {loadingPlatforms ? (
            <Loading message="Cargando plataformas..." />
          ) : errorPlatforms ? (
            <ErrorMessage title="Error al cargar las plataformas" message={errorPlatforms} />
          ) : (
            <SelectFilter
              id="platform-filter"
              label="Plataforma"
              value={platformFilter}
              options={platformOptions}
              onChange={setPlatformFilter}
            />
          )}
        </div>

        <SelectFilter
          id="sort-order"
          label="Ordenar por"
          value={sortOrder}
          options={SORT_OPTIONS}
          onChange={(value) => setSortOrder(value as SortOrder)}
        />

        {hasFilters && (
          <button type="button" className="btn-secondary" onClick={clearFilters}>
            Limpiar filtros
          </button>
        )}
      </section>

      <section aria-label="Listado de juegos">
        {loadingGames ? (
          <Loading message="Cargando juegos..." />
        ) : errorGames ? (
          <ErrorMessage title="Error al cargar los juegos" message={errorGames} />
        ) : games.length === 0 ? (
          <p className="games-empty">No hay juegos para mostrar.</p>
        ) : (
          <>
            <ResultsInfo count={sortedGames.length} total={games.length} />
            {sortedGames.length === 0 ? (
              <p className="games-empty">
                No hay juegos que coincidan con tu búsqueda. Prueba con otro nombre o limpia los filtros.
              </p>
            ) : (
              <div className="games-grid">
                {sortedGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </section>
  )
}

export default HomePage
