import { NavLink } from 'react-router-dom'

export function Navigation({ favoriteCount }: { favoriteCount: number }) {
  const active = 'rounded-full bg-teal-900 px-4 py-2 font-semibold text-white'
  const inactive = 'rounded-full px-4 py-2 font-semibold text-teal-900 hover:bg-teal-50'

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav aria-label="Основная навигация" className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-4 sm:px-8">
        <NavLink end to="/" className={({ isActive }) => isActive ? active : inactive}>Каталог</NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? active : inactive}>
          Избранное ({favoriteCount})
        </NavLink>
      </nav>
    </header>
  )
}
