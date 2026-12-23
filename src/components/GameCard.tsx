import { NavLink } from 'react-router-dom'
import type { Game } from '../types/rawg'
import { getCroppedImage } from '../utils/images'
import Chip from './Chip'
import RatingBadge from './RatingBadge'

interface GameCardProps {
  game: Game
}

function GameCard({ game }: GameCardProps) {
  const year = game.released ? game.released.slice(0, 4) : 'Sin fecha'
  const firstGenre = game.genres.length > 0 ? game.genres[0].name : ''

  return (
    <article className="game-card">
      <div className="game-card-image">
        {game.background_image ? (
          <img src={getCroppedImage(game.background_image)} alt={game.name} loading="lazy" />
        ) : (
          <div className="game-card-no-image">Sin imagen</div>
        )}
        <RatingBadge rating={game.rating} />
      </div>

      <div className="game-card-body">
        <h2>{game.name}</h2>
        <p className="game-card-meta">
          {year}
          {firstGenre ? ` · ${firstGenre}` : ''}
        </p>
        <div className="game-card-platforms">
          {game.parent_platforms.map((item) => (
            <Chip key={item.platform.id} label={item.platform.name} />
          ))}
        </div>
        <NavLink to={`/games/${game.id}`} className="btn-primary game-card-button">
          Ver detalle
        </NavLink>
      </div>
    </article>
  )
}

export default GameCard
