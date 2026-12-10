import { useState } from 'react'

// Lluvia de confeti hecha solo con CSS
export default function Confetti() {
  const [pieces] = useState(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 1.8 + Math.random() * 1.6,
        color: ['#ff5a2c', '#ffb020', '#22c38e', '#2fa8ff', '#7c5cff', '#ff4d6d'][i % 6],
        rotate: Math.random() * 360,
      })),
  )
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: p.left + '%',
            background: p.color,
            animationDelay: p.delay + 's',
            animationDuration: p.duration + 's',
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}
