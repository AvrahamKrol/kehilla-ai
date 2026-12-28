import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu } from 'lucide-react'

const navigation = [
  { to: '/', label: 'Главная', end: true },
  { to: '/yahrzeit', label: 'Памятные даты' },
  { to: '/contact', label: 'Контакты' },
]

export function AppHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Община в Тверии — главная">
          <span className="brand-mark">
            <Heart size={17} strokeWidth={1.7} />
          </span>
          <span className="brand-name">
            Наша община<span>Тверия</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary aria-label="Открыть меню">
            <Menu size={22} />
          </summary>
          <nav aria-label="Мобильная навигация">
            {navigation.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end}>
                {label}
              </NavLink>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
