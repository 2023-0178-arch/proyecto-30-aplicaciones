import { useState } from 'react'

// Resaltado de sintaxis muy simple para C# (sin librerías externas)
const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|\b(double|int|string|if|else|for|do|while|new|return|var|bool)\b|\b(Console|Math)\b|\b(\d+(?:\.\d+)?)\b/gm

function highlight(code) {
  const parts = []
  let last = 0
  let m
  while ((m = TOKEN.exec(code))) {
    if (m.index > last) parts.push(code.slice(last, m.index))
    const cls = m[1] ? 'tk-com' : m[2] ? 'tk-str' : m[3] ? 'tk-kw' : m[4] ? 'tk-cls' : 'tk-num'
    parts.push(
      <span key={m.index} className={cls}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  parts.push(code.slice(last))
  return parts
}

export default function CodeBlock({ code, lang = 'C#' }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* el portapapeles no está disponible */
    }
  }
  return (
    <div className="code">
      <div className="code-head">
        <span className="dots">
          <i /> <i /> <i />
        </span>
        <span>{lang} · Program.cs</span>
        <button onClick={copy}>{copied ? '✓ Copiado' : '📋 Copiar'}</button>
      </div>
      <pre>
        <code>{highlight(code)}</code>
      </pre>
    </div>
  )
}
