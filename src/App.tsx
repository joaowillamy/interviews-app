import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

type Theme = 'light' | 'dark'
const initialTheme = (): Theme =>
  (localStorage.getItem('theme') as Theme) ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <>
      <nav className="menu">
        <strong>Interview Practice</strong>
        <div className="tabs">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `tab${isActive ? ' active' : ''}`}
          >
            Screening Interview
          </NavLink>
          <NavLink
            to="/past-tense"
            className={({ isActive }) => `tab${isActive ? ' active' : ''}`}
          >
            🗣 Past Tense
          </NavLink>
          <NavLink
            to="/there-is"
            className={({ isActive }) => `tab${isActive ? ' active' : ''}`}
          >
            📍 There is/are
          </NavLink>
          <NavLink
            to="/relative-clauses"
            className={({ isActive }) => `tab${isActive ? ' active' : ''}`}
          >
            🔗 Who/That/Which
          </NavLink>
        </div>
        <button
          className="btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Alternar tema"
        >
          {theme === 'dark' ? '☀️ Claro' : '🌙 Escuro'}
        </button>
      </nav>
      <Outlet />
    </>
  )
}
