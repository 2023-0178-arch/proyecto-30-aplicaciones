import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import exercises, { CATEGORIES } from '../data/exercises'
import { searchExercises } from '../data/search'

// Buscador rápido estilo "Ctrl + K", navegable con las flechas
export default function CommandPalette({ onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const results = useMemo(() => (q ? searchExercises(q) : exercises).slice(0, 8), [q])

  useEffect(() => inputRef.current?.focus(), [])

  const go = (e) => {
    navigate(`/reto/${e.id}`)
    onClose()
  }

  const onKey = (ev) => {
    if (ev.key === 'ArrowDown') {
      ev.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (ev.key === 'ArrowUp') {
      ev.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (ev.key === 'Enter' && results[active]) go(results[active])
  }

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setActive(0)
          }}
          onKeyDown={onKey}
          placeholder="Escribe: factorial, salario, 20, bucles…"
        />
        <ul>
          {results.map((e, i) => (
            <li
              key={e.id}
              className={i === active ? 'active' : ''}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(e)}
            >
              <span className="pal-icon">{e.icon}</span>
              <span className="pal-text">
                <strong>{e.title}</strong>
                <small>{e.short}</small>
              </span>
              <span className="pal-cat">{CATEGORIES[e.category].label}</span>
            </li>
          ))}
          {!results.length && <li className="empty">No hay resultados para “{q}” 😕</li>}
        </ul>
        <div className="palette-foot">↑↓ moverse · Enter abrir · Esc cerrar</div>
      </div>
    </div>
  )
}
