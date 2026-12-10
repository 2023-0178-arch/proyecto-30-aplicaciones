import { createContext, useContext, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import CommandPalette from './components/CommandPalette'
import Home from './pages/Home'
import ExercisePage from './pages/ExercisePage'
import useLocalStorage from './hooks/useLocalStorage'

// Estado global compartido: favoritos, completados y tema
const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export default function App() {
  const [favorites, setFavorites] = useLocalStorage('retos:favoritos', [])
  const [completed, setCompleted] = useLocalStorage('retos:completados', [])
  const [theme, setTheme] = useLocalStorage('retos:tema', 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Sube al inicio al cambiar de página
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  // Atajo de teclado: Ctrl + K abre el buscador rápido
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
      if (e.key === 'Escape') setPaletteOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleFavorite = (id) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  const markCompleted = (id) => setCompleted((c) => (c.includes(id) ? c : [...c, id]))

  const value = {
    favorites,
    toggleFavorite,
    completed,
    markCompleted,
    resetProgress: () => setCompleted([]),
    theme,
    toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    openPalette: () => setPaletteOpen(true),
  }

  return (
    <AppContext.Provider value={value}>
      <div className="layout">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        <div className="main">
          <header className="topbar">
            <button className="icon-btn only-mobile" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
              ☰
            </button>
            <button className="search-trigger" onClick={() => setPaletteOpen(true)}>
              <span>🔍 Buscar un reto…</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button className="icon-btn" onClick={value.toggleTheme} aria-label="Cambiar tema" title="Cambiar tema">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </header>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reto/:id" element={<ExercisePage />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <footer className="footer">
            Hecho con ⚛️ React + Vite · 30 ejercicios de C# convertidos a la web
          </footer>
        </div>
      </div>
      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </AppContext.Provider>
  )
}
