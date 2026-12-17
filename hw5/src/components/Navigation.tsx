import { Link, NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link
          to="/"
          className="text-lg font-bold text-slate-900 transition-colors hover:text-slate-700"
        >
          Каталог товаров
        </Link>

        <nav aria-label="Основная навигация" className="flex flex-wrap items-center gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white'
                : 'rounded-lg bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200'
            }
          >
            Каталог
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? 'inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white'
                : 'inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200'
            }
          >
            <span>Избранное</span>
            <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-slate-900">
              {favoritesCount}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
