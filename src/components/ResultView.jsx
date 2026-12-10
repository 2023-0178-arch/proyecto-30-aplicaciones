// Muestra cualquier tipo de resultado que devuelva un ejercicio
export default function ResultView({ result }) {
  if (result.error) {
    return (
      <div className="result error-box">
        <span className="result-emoji">⚠️</span>
        <div>
          <strong>Revisa los datos</strong>
          <p>{result.error}</p>
        </div>
      </div>
    )
  }
  const maxBar = Math.max(1, ...(result.bars || []).map((b) => b.value))

  return (
    <div className="result">
      {result.main && (
        <div className="result-main">
          <span>{result.main.label}</span>
          <strong>{result.main.value}</strong>
          {result.badge && <em className={`badge ${result.badge.tone}`}>{result.badge.text}</em>}
        </div>
      )}

      {result.letters && (
        <div className="letters">
          {result.letters.map((l, i) => (
            <span key={i} className={`letter ${l.state}`} style={{ animationDelay: i * 60 + 'ms' }}>
              {l.c === ' ' ? '␣' : l.c}
            </span>
          ))}
        </div>
      )}

      {result.items?.length > 0 && (
        <div className="result-items">
          {result.items.map((it) => (
            <div key={it.label} className="result-item">
              <span>{it.label}</span>
              <strong>{it.value}</strong>
            </div>
          ))}
        </div>
      )}

      {result.progress && (
        <div className="meter">
          <div className="meter-head">
            <span>{result.progress.label}</span>
            <strong>{Math.round((result.progress.value / result.progress.max) * 100)}%</strong>
          </div>
          <div className="bar">
            <div
              className="bar-fill"
              style={{ width: Math.min(100, (result.progress.value / result.progress.max) * 100) + '%' }}
            />
          </div>
        </div>
      )}

      {result.bars && (
        <div className="bars">
          {result.bars.map((b) => (
            <div className="bar-row" key={b.label}>
              <span className="bar-label">{b.label}</span>
              <div className="bar-track">
                <div className="bar-value" style={{ width: (b.value / maxBar) * 100 + '%', background: b.color }} />
              </div>
              <strong>{b.value}</strong>
            </div>
          ))}
        </div>
      )}

      {result.chips && (
        <div className="chip-list">
          {result.chips.map((c) => (
            <span className="vchip plain" key={c}>
              {c}
            </span>
          ))}
          {result.chipsNote && <span className="muted">{result.chipsNote}</span>}
        </div>
      )}

      {result.table && (
        <div className="table-wrap">
          <table className="out-table">
            <thead>
              <tr>
                {result.table.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result.parabola && <Parabola {...result.parabola} />}
      {result.triangle && <Triangle {...result.triangle} />}
    </div>
  )
}

// Gráfica de la parábola y = ax² + bx + c en SVG
function Parabola({ a, b, c }) {
  const vx = -b / (2 * a)
  const x0 = vx - 6
  const x1 = vx + 6
  const pts = Array.from({ length: 121 }, (_, i) => {
    const x = x0 + (i / 120) * (x1 - x0)
    return [x, a * x * x + b * x + c]
  })
  const ys = pts.map((p) => p[1])
  const yMin = Math.min(...ys, 0)
  const yMax = Math.max(...ys, 0)
  const W = 520
  const H = 220
  const sx = (x) => ((x - x0) / (x1 - x0)) * W
  const sy = (y) => H - ((y - yMin) / (yMax - yMin || 1)) * H
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ')
  const showY = x0 <= 0 && x1 >= 0
  return (
    <div className="plot">
      <svg viewBox={`-10 -10 ${W + 20} ${H + 20}`}>
        <line x1="0" x2={W} y1={sy(0)} y2={sy(0)} className="axis" />
        {showY && <line x1={sx(0)} x2={sx(0)} y1="0" y2={H} className="axis" />}
        <path d={d} className="curve" />
        <circle cx={sx(vx)} cy={sy(a * vx * vx + b * vx + c)} r="5" className="dot" />
      </svg>
      <small>
        y = {a}x² {b >= 0 ? '+' : '−'} {Math.abs(b)}x {c >= 0 ? '+' : '−'} {Math.abs(c)} · el punto marca el vértice
      </small>
    </div>
  )
}

// Dibujo del triángulo rectángulo a escala
function Triangle({ a, b }) {
  const s = 180 / Math.max(a, b)
  const w = b * s
  const h = a * s
  return (
    <div className="plot">
      <svg viewBox={`-30 -20 ${w + 90} ${h + 60}`} style={{ maxHeight: 240 }}>
        <polygon points={`0,${h} ${w},${h} 0,0`} className="tri" />
        <rect x="0" y={h - 14} width="14" height="14" className="right-angle" />
        <text x="-24" y={h / 2}>a</text>
        <text x={w / 2} y={h + 28}>b</text>
        <text x={w / 2 + 12} y={h / 2 - 6}>c</text>
      </svg>
    </div>
  )
}
