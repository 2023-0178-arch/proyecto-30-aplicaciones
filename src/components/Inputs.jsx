import { useState } from 'react'

// Lista dinámica de valores (números o texto) con chips
export function ListInput({ field, value, onChange }) {
  const [draft, setDraft] = useState('')
  const isText = field.itemType === 'text'
  const [count, setCount] = useState(field.defaultCount || 10)

  const add = () => {
    const items = draft
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (isText ? s : Number(s)))
      .filter((v) => isText || !Number.isNaN(v))
    if (items.length) onChange([...value, ...items])
    setDraft('')
  }

  return (
    <div className="list-input">
      <div className="list-add">
        <input
          className="input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
          placeholder={isText ? 'Escribe y presiona Enter (o separa con comas)' : 'Ej: 12, 7, -3 y Enter'}
        />
        <button type="button" className="btn small" onClick={add}>
          Agregar
        </button>
      </div>
      <div className="list-tools">
        <label>
          🎲 Generar
          <input
            type="number"
            min="1"
            max="1000"
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
          />
          aleatorios
        </label>
        <button
          type="button"
          className="btn small ghost"
          onClick={() => onChange(Array.from({ length: count }, field.random))}
        >
          Generar
        </button>
        <button type="button" className="btn small ghost" onClick={() => onChange([])}>
          Limpiar
        </button>
        <span className="muted">{value.length} elementos</span>
      </div>
      <div className="chip-list">
        {value.map((v, i) => (
          <span className="vchip" key={i}>
            {String(v)}
            <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))}>
              ×
            </button>
          </span>
        ))}
        {!value.length && <span className="muted">La lista está vacía.</span>}
      </div>
    </div>
  )
}

// Tabla editable con filas (por ejemplo: horas y tarifa de cada trabajador)
export function RowsInput({ field, value, onChange }) {
  const update = (i, col, v) => onChange(value.map((r, j) => (j === i ? { ...r, [col]: v } : r)))
  const canAdd = !field.max || value.length < field.max
  return (
    <div className="rows-input">
      <table>
        <thead>
          <tr>
            <th>#</th>
            {field.columns.map((c) => (
              <th key={c.name}>{c.label}</th>
            ))}
            <th />
          </tr>
        </thead>
        <tbody>
          {value.map((row, i) => (
            <tr key={i}>
              <td className="muted">{i + 1}</td>
              {field.columns.map((c) => (
                <td key={c.name}>
                  <input
                    className="input"
                    type="number"
                    step="any"
                    value={row[c.name]}
                    onChange={(e) => update(i, c.name, e.target.value)}
                  />
                </td>
              ))}
              <td>
                <button type="button" className="icon-btn" onClick={() => onChange(value.filter((_, j) => j !== i))}>
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="list-tools">
        <button
          type="button"
          className="btn small"
          disabled={!canAdd}
          onClick={() => onChange([...value, Object.fromEntries(field.columns.map((c) => [c.name, '']))])}
        >
          + Agregar fila
        </button>
        <button
          type="button"
          className="btn small ghost"
          onClick={() => onChange(Array.from({ length: field.defaultRows || 3 }, field.random))}
        >
          🎲 Datos aleatorios
        </button>
        <button type="button" className="btn small ghost" onClick={() => onChange([])}>
          Limpiar
        </button>
      </div>
    </div>
  )
}
