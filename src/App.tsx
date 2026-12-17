import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

type Theme = 'light' | 'dark'
const initialTheme = (): Theme =>
  (localStorage.getItem('theme') as Theme) ??
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

const EXERCISES = ['/there-is', '/relative-clauses', '/there-is/quiz', '/relative-clauses/quiz']

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [dropOpen, setDropOpen] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const exercisesActive = EXERCISES.some((p) => location.pathname.startsWith(p))

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <>
      <nav className="menu">
        <strong>Interview Practice</strong>
        <div className="tabs">
          <NavLink to="/" end className={({ isActive }) => `tab${isActive ? ' active' : ''}`}>
            Screening Interview
          </NavLink>
          <NavLink to="/past-tense" className={({ isActive }) => `tab${isActive ? ' active' : ''}`}>
            🗣 Past Tense
          </NavLink>
          <div className="dropdown" ref={dropRef}>
            <button
              className={`tab dropdown-trigger${exercisesActive ? ' active' : ''}`}
              onClick={() => setDropOpen((o) => !o)}
              aria-expanded={dropOpen}
            >
              📚 Exercícios ▾
            </button>
            {dropOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-group-label">There is / are</div>
                <NavLink to="/there-is" className="dropdown-item" onClick={() => setDropOpen(false)}>
                  📍 Treino
                </NavLink>
                <NavLink to="/there-is/quiz" className="dropdown-item" onClick={() => setDropOpen(false)}>
                  🧠 Quiz
                </NavLink>
                <div className="dropdown-divider" />
                <div className="dropdown-group-label">Who / That / Which</div>
                <NavLink to="/relative-clauses" className="dropdown-item" onClick={() => setDropOpen(false)}>
                  🔗 Treino
                </NavLink>
                <NavLink to="/relative-clauses/quiz" className="dropdown-item" onClick={() => setDropOpen(false)}>
                  🧠 Quiz
                </NavLink>
              </div>
            )}
          </div>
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
