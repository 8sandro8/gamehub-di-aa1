import { NavLink } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="not-found-code">404</p>
      <h1>Esta página no existe</h1>
      <p className="not-found-text">
        La dirección que has escrito no corresponde a ninguna página de GameHub. Vuelve al
        catálogo para seguir buscando juegos.
      </p>
      <NavLink to="/" className="btn-primary">
        Volver al catálogo
      </NavLink>
    </section>
  )
}

export default NotFoundPage
