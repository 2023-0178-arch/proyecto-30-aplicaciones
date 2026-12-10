import { useEffect, useState } from 'react'

// Igual que useState, pero guarda el valor en el navegador
export default function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* sin almacenamiento disponible */
    }
  }, [key, value])
  return [value, setValue]
}
