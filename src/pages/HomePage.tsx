import ErrorMessage from '../components/ErrorMessage'
import GameCard from '../components/GameCard'
import Loading from '../components/Loading'
import ResultsInfo from '../components/ResultsInfo'
import SearchBar from '../components/SearchBar'
import SelectFilter from '../components/SelectFilter'
import type { SelectOption } from '../components/SelectFilter'
import type { Game, Genre, Platform } from '../types/rawg'
import type { SortOrder } from '../types/filters'

const SORT_OPTIONS: SelectOption[] = [
  { value: 'name-asc', label: 'Nombre (A-Z)' },
  { value: 'name-desc', label: 'Nombre (Z-A)' },
  { value: 'rating-desc', label: 'Valoración (mayor a menor)' },
  { value: 'rating-asc', label: 'Valoración (menor a mayor)' },
]

interface HomePageProps {
  games: Game[]
  genres: Genre[]
  platforms: Platform[]
  loadingGames: boolean
  loadingGenres: boolean
  loadingPlatforms: boolean
  errorGames: string | null
  errorGenres: string | null
  errorPlatforms: string | null
  query: string
  genreFilter: string
  platformFilter: string
  sortOrder: SortOrder
  onQueryChange: (value: string) => void
  onGenreChange: (value: string) => void
  onPlatformChange: (value: string) => void
  onSortChange: (value: SortOrder) => void
}

function HomePage({
  games,
  genres,
  platforms,
  loadingGames,
  loadingGenres,
  loadingPlatforms,
  errorGames,
  errorGenres,
  errorPlatforms,
  query,
  genreFilter,
  platformFilter,
  sortOrder,
  onQueryChange,
  onGenreChange,
  onPlatformChange,
  onSortChange,
}: HomePageProps) {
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
    onQueryChange('')
    onGenreChange('all')
    onPlatformChange('all')
  }

  return (
    <section className="home">
      <h1>Catálogo de videojuegos</h1>
      <p>Busca por nombre, filtra por género o plataforma y ordena los resultados.</p>

      <section aria-label="Búsqueda y filtros" className="filters">
        <SearchBar value={query} onChange={onQueryChange} />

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
              onChange={onGenreChange}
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
              onChange={onPlatformChange}
            />
          )}
        </div>

        <SelectFilter
          id="sort-order"
          label="Ordenar por"
          value={sortOrder}
          options={SORT_OPTIONS}
          onChange={(value) => onSortChange(value as SortOrder)}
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
