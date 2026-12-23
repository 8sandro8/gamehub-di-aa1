import { useParams } from 'react-router-dom'

function GameDetailPage() {
  const { id } = useParams()

  return (
    <section className="game-detail">
      <h1>Detalle del juego {id}</h1>
    </section>
  )
}

export default GameDetailPage
