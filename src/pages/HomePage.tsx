import { useEffect, useState } from 'react'
import Chip from '../components/Chip'
import ErrorMessage from '../components/ErrorMessage'
import GameCard from '../components/GameCard'
import Loading from '../components/Loading'
import type { Game, Genre, Platform } from '../types/rawg'
import { getGames, getGenres, getPlatforms } from '../utils/api'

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

  return (
    <section className="home">
      <h1>Catálogo de videojuegos</h1>
      <p>Busca por nombre, filtra por género o plataforma y ordena los resultados.</p>

      {/* provisional: pasan a ser opciones de los desplegables en busqueda-filtros-orden */}
      <div className="panel">
        <div>
          <h2>Géneros</h2>
          {loadingGenres ? (
            <Loading message="Cargando géneros..." />
          ) : errorGenres ? (
            <ErrorMessage title="Error al cargar los géneros" message={errorGenres} />
          ) : (
            <div className="panel-chips">
              {genres.map((genre) => (
                <Chip key={genre.id} label={genre.name} />
              ))}
            </div>
          )}
        </div>
        <div>
          <h2>Plataformas</h2>
          {loadingPlatforms ? (
            <Loading message="Cargando plataformas..." />
          ) : errorPlatforms ? (
            <ErrorMessage title="Error al cargar las plataformas" message={errorPlatforms} />
          ) : (
            <div className="panel-chips">
              {platforms.map((platform) => (
                <Chip key={platform.id} label={platform.name} />
              ))}
            </div>
          )}
        </div>
      </div>

      <section aria-label="Listado de juegos">
        {loadingGames ? (
          <Loading message="Cargando juegos..." />
        ) : errorGames ? (
          <ErrorMessage title="Error al cargar los juegos" message={errorGames} />
        ) : games.length === 0 ? (
          <p className="games-empty">No hay juegos para mostrar.</p>
        ) : (
          <div className="games-grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>
    </section>
  )
}

export default HomePage
