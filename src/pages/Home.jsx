import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import exercises, { CATEGORIES } from '../data/exercises'
import { searchExercises } from '../data/search'
import { useApp } from '../App'

export default function Home() {
  const { favorites, toggleFavorite, completed } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('todos')
  const [onlyFavs, setOnlyFavs] = useState(false)
  const [sort, setSort] = useState('numero')
  const navigate = useNavigate()

  // Filtrado en vivo: búsqueda + categoría + favoritos + orden
  const list = useMemo(() => {
    let r = searchExercises(query)
    if (category !== 'todos') r = r.filter((e) => e.category === category)
    if (onlyFavs) r = r.filter((e) => favorites.includes(e.id))
    if (sort === 'az') r = [...r].sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'pendientes') r = [...r].sort((a, b) => completed.includes(a.id) - completed.includes(b.id))
    return r
  }, [query, category, onlyFavs, sort, favorites, completed])

  const surprise = () => {
    const pool = exercises.filter((e) => !completed.includes(e.id))
    const pick = (pool.length ? pool : exercises)[Math.floor(Math.random() * (pool.length || exercises.length))]
    navigate(`/reto/${pick.id}`)
  }

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-glow" />
        <span className="eyebrow">C# → ⚛️ React</span>
        <h1>
          Explora los retos <span className="spark">✳</span>
        </h1>
        <p>
          30 aplicaciones de consola en C# convertidas en mini apps interactivas. Busca un reto, pruébalo con tus
          propios datos y compara con el código original.
        </p>
        <div className="hero-stats">
          <div>
            <strong>{exercises.length}</strong>
            <span>retos</span>
          </div>
          <div>
            <strong>{Object.keys(CATEGORIES).length}</strong>
            <span>categorías</span>
          </div>
          <div>
            <strong>{completed.length}</strong>
            <span>completados</span>
          </div>
          <div>
            <strong>{favorites.length}</strong>
            <span>favoritos</span>
          </div>
        </div>
        <button className="btn ghost" onClick={surprise}>
          🎲 Reto sorpresa
        </button>
      </section>

      <section className="toolbar">
        <div className="search-box">
          <span>🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, tema o número…"
          />
          {query && (
            <button className="clear" onClick={() => setQuery('')} aria-label="Borrar búsqueda">
              ✕
            </button>
          )}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="select">
          <option value="numero">Orden: número</option>
          <option value="az">Orden: A → Z</option>
          <option value="pendientes">Pendientes primero</option>
        </select>
      </section>

      <div className="chips">
        <button className={`chip ${category === 'todos' ? 'on' : ''}`} onClick={() => setCategory('todos')}>
          ✨ Todos
        </button>
        {Object.entries(CATEGORIES).map(([key, c]) => (
          <button
            key={key}
            className={`chip ${category === key ? 'on' : ''}`}
            onClick={() => setCategory(key)}
            style={{ '--c': c.color }}
          >
            {c.icon} {c.label}
          </button>
        ))}
        <button className={`chip ${onlyFavs ? 'on' : ''}`} onClick={() => setOnlyFavs((v) => !v)}>
          ⭐ Favoritos
        </button>
        <span className="results-pill">{list.length} resultados</span>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <div>🔎</div>
          <p>No encontramos retos con esos filtros.</p>
          <button
            className="btn"
            onClick={() => {
              setQuery('')
              setCategory('todos')
              setOnlyFavs(false)
            }}
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid">
          {list.map((e, i) => {
            const cat = CATEGORIES[e.category]
            const done = completed.includes(e.id)
            const fav = favorites.includes(e.id)
            return (
              <article className="card" key={e.id} style={{ '--c': cat.color, animationDelay: i * 35 + 'ms' }}>
                <div className="card-top">
                  <div className="card-icon">{e.icon}</div>
                  <div className="card-tags">
                    <span className="tag">
                      {cat.icon} {cat.label}
                    </span>
                    <button
                      className={`star ${fav ? 'on' : ''}`}
                      onClick={() => toggleFavorite(e.id)}
                      aria-label="Marcar como favorito"
                    >
                      {fav ? '★' : '☆'}
                    </button>
                  </div>
                </div>
                <span className="card-num">
                  RETO Nº {String(e.order).padStart(2, '0')}
                  {done && <span className="done">✓ Completado</span>}
                </span>
                <h3>{e.title}</h3>
                <p>{e.short}</p>
                <Link to={`/reto/${e.id}`} className="btn card-btn">
                  Ver ejercicio <span>↗</span>
                </Link>
              </article>
            )
          })}
        </div>
      )}
    </main>
  )
}
