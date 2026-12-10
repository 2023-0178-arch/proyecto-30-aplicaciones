import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import exercises, { CATEGORIES } from '../data/exercises'
import { useApp } from '../App'
import { ListInput, RowsInput } from '../components/Inputs'
import ResultView from '../components/ResultView'
import CodeBlock from '../components/CodeBlock'
import Confetti from '../components/Confetti'

// Valores iniciales del formulario según el tipo de cada entrada
function initialValues(ex) {
  return Object.fromEntries(
    ex.inputs.map((f) => {
      if (f.type === 'list') return [f.name, Array.from({ length: Math.min(f.defaultCount || 5, 12) }, f.random)]
      if (f.type === 'rows') return [f.name, Array.from({ length: f.defaultRows || 3 }, f.random)]
      return [f.name, f.default ?? '']
    }),
  )
}

// Convierte los textos del formulario a números donde corresponde
function parseValues(ex, values) {
  const out = {}
  for (const f of ex.inputs) {
    const v = values[f.name]
    if (f.type === 'number') {
      if (v === '' || v === null || Number.isNaN(Number(v))) return { missing: f.label }
      out[f.name] = Number(v)
    } else if (f.type === 'rows') {
      const rows = v.map((r) => Object.fromEntries(f.columns.map((c) => [c.name, Number(r[c.name])])))
      if (v.some((r) => f.columns.some((c) => r[c.name] === '' || Number.isNaN(Number(r[c.name])))))
        return { missing: f.label }
      out[f.name] = rows
    } else out[f.name] = v
  }
  return { values: out }
}

// La "key" hace que React cree el componente de cero al cambiar de reto
export default function ExercisePage() {
  const { id } = useParams()
  return <ExerciseView key={id} id={id} />
}

function ExerciseView({ id }) {
  const index = exercises.findIndex((e) => e.id === Number(id))
  const ex = exercises[index]
  const { favorites, toggleFavorite, completed, markCompleted } = useApp()
  const [values, setValues] = useState(() => (ex ? initialValues(ex) : {}))
  const [result, setResult] = useState(null)
  const [runKey, setRunKey] = useState(0)
  const [tab, setTab] = useState('prueba')
  const [history, setHistory] = useState([])
  const [toast, setToast] = useState('')

  if (!ex) {
    return (
      <main className="page">
        <div className="empty-state">
          <div>🤔</div>
          <p>Ese reto no existe.</p>
          <Link className="btn" to="/">
            Volver al inicio
          </Link>
        </div>
      </main>
    )
  }

  const cat = CATEGORIES[ex.category]
  const prev = exercises[index - 1]
  const next = exercises[index + 1]
  const fav = favorites.includes(ex.id)

  const run = (e) => {
    e.preventDefault()
    const parsed = parseValues(ex, values)
    const r = parsed.missing ? { error: `Completa el campo "${parsed.missing}".` } : ex.run(parsed.values)
    setResult(r)
    setRunKey((k) => k + 1)
    if (!r.error) {
      if (!completed.includes(ex.id)) {
        markCompleted(ex.id)
        setToast('🏆 ¡Reto completado!')
        setTimeout(() => setToast(''), 2200)
      }
      if (r.main) setHistory((h) => [{ t: new Date().toLocaleTimeString(), ...r.main }, ...h].slice(0, 5))
    }
  }

  const reset = () => {
    setValues(Object.fromEntries(ex.inputs.map((f) => [f.name, f.type === 'list' || f.type === 'rows' ? [] : ''])))
    setResult(null)
  }

  const set = (name, v) => setValues((s) => ({ ...s, [name]: v }))

  return (
    <main className="page" style={{ '--c': cat.color }}>
      {result?.confetti && <Confetti key={runKey} />}
      {toast && <div className="toast">{toast}</div>}

      <Link to="/" className="back">
        ← Todos los retos
      </Link>

      <section className="ex-hero">
        <span className="ex-watermark">{String(ex.order).padStart(2, '0')}</span>
        <div className="ex-title">
          <span className="ex-icon">{ex.icon}</span>
          <div>
            <span className="card-num">
              RETO Nº {String(ex.order).padStart(2, '0')} · ejercicio {ex.id} del documento
            </span>
            <h1>{ex.title}</h1>
          </div>
        </div>
        <p>{ex.short}</p>
        <div className="ex-tags">
          <span className="tag accent">🧠 Lógica de programación · C# → React</span>
          <span className="tag">
            {cat.icon} {cat.label}
          </span>
          <button className={`tag fav-btn ${fav ? 'on' : ''}`} onClick={() => toggleFavorite(ex.id)}>
            {fav ? '★ En favoritos' : '☆ Añadir a favoritos'}
          </button>
          {completed.includes(ex.id) && <span className="tag ok">✓ Completado</span>}
        </div>
      </section>

      <h2 className="section-title">📖 Enunciado</h2>
      <div className="panel">
        <p className="statement">{ex.statement}</p>
        {ex.note && <p className="note">💡 {ex.note}</p>}
      </div>

      <div className="tabs">
        <button className={tab === 'prueba' ? 'on' : ''} onClick={() => setTab('prueba')}>
          💡 Prueba el ejercicio
        </button>
        <button className={tab === 'codigo' ? 'on' : ''} onClick={() => setTab('codigo')}>
          {'</>'} Código C# original
        </button>
      </div>

      {tab === 'prueba' ? (
        <>
          <form className="panel form" onSubmit={run}>
            <div className="fields">
              {ex.inputs.map((f) => (
                <div key={f.name} className={`field ${f.type === 'list' || f.type === 'rows' ? 'wide' : ''}`}>
                  <label>✍️ {f.label}</label>
                  {f.type === 'list' ? (
                    <ListInput field={f} value={values[f.name] || []} onChange={(v) => set(f.name, v)} />
                  ) : f.type === 'rows' ? (
                    <RowsInput field={f} value={values[f.name] || []} onChange={(v) => set(f.name, v)} />
                  ) : (
                    <input
                      className="input"
                      type={f.type === 'number' ? 'number' : 'text'}
                      step="any"
                      value={values[f.name] ?? ''}
                      placeholder={f.placeholder || `Introduce ${f.label.toLowerCase()}`}
                      onChange={(e) => set(f.name, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="actions">
              <button className="btn run" type="submit">
                ▶ Ejecutar ejercicio
              </button>
              <button className="btn ghost" type="button" onClick={reset}>
                ↺ Reiniciar
              </button>
            </div>
          </form>

          {result && (
            <>
              <h2 className="section-title">🎯 Resultado</h2>
              <div key={runKey} className="pop">
                <ResultView result={result} />
              </div>
            </>
          )}

          {history.length > 1 && (
            <div className="history">
              <h3>🕘 Ejecuciones anteriores</h3>
              {history.slice(1).map((h, i) => (
                <div key={i} className="history-row">
                  <span className="muted">{h.t}</span>
                  <span>{h.label}</span>
                  <strong>{h.value}</strong>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <CodeBlock code={ex.code} />
      )}

      <nav className="pager">
        {prev ? (
          <Link to={`/reto/${prev.id}`} className="pager-link">
            <small>← Anterior</small>
            <strong>
              {prev.icon} {prev.title}
            </strong>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/reto/${next.id}`} className="pager-link right">
            <small>Siguiente →</small>
            <strong>
              {next.icon} {next.title}
            </strong>
          </Link>
        )}
      </nav>
    </main>
  )
}
