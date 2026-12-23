import { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import Chip from '../components/Chip'
import ErrorMessage from '../components/ErrorMessage'
import InfoBlock from '../components/InfoBlock'
import Loading from '../components/Loading'
import RatingBadge from '../components/RatingBadge'
import type { GameDetail } from '../types/rawg'
import { getGameDetail } from '../utils/api'
import { formatDate } from '../utils/formatDate'
import NotFoundPage from './NotFoundPage'

function GameDetailPage() {
  const { id } = useParams()
  const numericId = id ? Number(id) : NaN
  const isInvalidId = isNaN(numericId) || numericId <= 0

  const [game, setGame] = useState<GameDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isNaN(numericId) || numericId <= 0) {
      return
    }

    // Al cambiar de id hay que volver a mostrar la carga y limpiar el error
    // eslint-disable-next-line react/set-state-in-effect
    setLoading(true)
    setError(null)
    getGameDetail(numericId)
      .then((data) => {
        setGame(data)
        setLoading(false)
      })
      .catch((error: Error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [numericId])

  if (isInvalidId) {
    return <NotFoundPage />
  }

  return (
    <section className="game-detail-page">
      <NavLink to="/" className="back-link">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        Volver al catálogo
      </NavLink>

      {loading ? (
        <Loading message="Cargando el juego..." />
      ) : error ? (
        <ErrorMessage title="No se ha podido cargar el juego" message={error} />
      ) : game ? (
        <>
          <article className="game-detail">
            <div className="game-detail-image">
              {game.background_image ? (
                <img src={game.background_image} alt={game.name} />
              ) : (
                <div className="game-detail-no-image">Sin imagen</div>
              )}
            </div>

            <div className="game-detail-info">
              <h1>{game.name}</h1>

              <div className="game-detail-meta">
                <RatingBadge rating={game.rating} showMax />
                <p>Lanzamiento: {formatDate(game.released)}</p>
              </div>

              <section className="game-detail-panel" aria-label="Datos del juego">
                <InfoBlock title="Géneros">
                  {game.genres.length > 0 ? (
                    <div className="game-detail-chips">
                      {game.genres.map((genre) => (
                        <Chip key={genre.id} label={genre.name} />
                      ))}
                    </div>
                  ) : (
                    <p className="detail-empty">No consta</p>
                  )}
                </InfoBlock>

                <InfoBlock title="Plataformas">
                  {game.parent_platforms.length > 0 ? (
                    <div className="game-detail-chips">
                      {game.parent_platforms.map((item) => (
                        <Chip key={item.platform.id} label={item.platform.name} />
                      ))}
                    </div>
                  ) : (
                    <p className="detail-empty">No consta</p>
                  )}
                </InfoBlock>

                <InfoBlock
                  title={game.developers.length > 1 ? 'Desarrolladoras' : 'Desarrolladora'}
                >
                  {game.developers.length > 0 ? (
                    <p>{game.developers.map((developer) => developer.name).join(', ')}</p>
                  ) : (
                    <p className="detail-empty">No consta</p>
                  )}
                </InfoBlock>
              </section>

              {game.website && game.website.startsWith('http') ? (
                <a
                  className="btn-primary game-detail-web"
                  href={game.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visitar la web oficial
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14L21 3" />
                  </svg>
                </a>
              ) : null}
            </div>
          </article>

          <section className="game-detail-description" aria-label="Descripción">
            <h2>Descripción</h2>
            {game.description_raw ? (
              <p>{game.description_raw}</p>
            ) : (
              <p className="detail-empty">Este juego no tiene descripción.</p>
            )}
          </section>
        </>
      ) : null}
    </section>
  )
}

export default GameDetailPage
