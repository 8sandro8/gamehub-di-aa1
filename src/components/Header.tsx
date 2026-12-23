import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="brand">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="7" width="20" height="11" rx="5" />
          <path d="M7 10v5M4.5 12.5h5" />
          <circle cx="16" cy="11.5" r="1" />
          <circle cx="18.5" cy="14" r="1" />
        </svg>
        GameHub
      </NavLink>

      <nav aria-label="Principal">
        <NavLink to="/" className="nav-link" end>
          Inicio
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
