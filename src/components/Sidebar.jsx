import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import exercises, { CATEGORIES } from '../data/exercises'
import { useApp } from '../App'

// Menú dinámico: se genera solo a partir de la lista de ejercicios
export default function Sidebar({ open, onClose }) {
  const { completed, favorites } = useApp()
  const [collapsed, setCollapsed] = useState({})
  const pct = Math.round((completed.length / exercises.length) * 100)

  const groups = Object.entries(CATEGORIES).map(([key, cat]) => ({
    key,
    ...cat,
    items: exercises.filter((e) => e.category === key),
  }))
  const favs = exercises.filter((e) => favorites.includes(e.id))

  const Item = ({ e }) => (
    <NavLink to={`/reto/${e.id}`} className="side-link">
      <span className="side-num">{String(e.order).padStart(2, '0')}</span>
      <span className="side-title">{e.title}</span>
      {completed.includes(e.id) && <span className="side-check">✓</span>}
    </NavLink>
  )

  return (
    <>
      <div className={`backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`} onClick={(e) => e.target.closest('a') && onClose()}>
        <NavLink to="/" className="brand">
          <span className="brand-logo">{'{ }'}</span>
          <span>
            <strong>Retos C#</strong>
            <small>convertidos a React</small>
          </span>
        </NavLink>

        <div className="progress-card">
          <div className="progress-head">
            <span>Tu progreso</span>
            <strong>
              {completed.length}/{exercises.length}
            </strong>
          </div>
          <div className="bar">
            <div className="bar-fill" style={{ width: pct + '%' }} />
          </div>
        </div>

        <nav className="side-nav">
          <NavLink to="/" end className="side-link home-link">
            🏠 <span className="side-title">Inicio</span>
          </NavLink>

          {favs.length > 0 && (
            <div className="side-group">
              <div className="side-group-title static">⭐ Favoritos</div>
              {favs.map((e) => (
                <Item key={e.id} e={e} />
              ))}
            </div>
          )}

          {groups.map((g) => (
            <div className="side-group" key={g.key}>
              <button
                className="side-group-title"
                onClick={() => setCollapsed((c) => ({ ...c, [g.key]: !c[g.key] }))}
              >
                <span>
                  {g.icon} {g.label}
                </span>
                <span className="count">{g.items.length}</span>
                <span className={`chev ${collapsed[g.key] ? '' : 'down'}`}>›</span>
              </button>
              {!collapsed[g.key] && g.items.map((e) => <Item key={e.id} e={e} />)}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
