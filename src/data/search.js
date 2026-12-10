import exercises, { CATEGORIES } from './exercises'

// Quita tildes y pasa a minúsculas para buscar sin importar acentos
export const normalize = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function searchExercises(query, list = exercises) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list.filter((e) => {
    const haystack = normalize(
      [e.title, e.short, e.statement, CATEGORIES[e.category].label, e.order, e.id].join(' '),
    )
    return words.every((w) => haystack.includes(w))
  })
}
