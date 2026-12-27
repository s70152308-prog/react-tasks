import { useEffect, useState } from 'react'

// Список строк, который сохраняется в браузере. Посторонние значения отбрасываются.
export function useSavedList(name, allowed) {
  const key = `recipes-site:${name}`
  const [list, setList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      return Array.isArray(saved) ? saved.filter((item) => allowed.includes(item)) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list))
    } catch {
      // Хранилище недоступно: сайт работает, но выбор не сохранится.
    }
  }, [key, list])

  const toggle = (item) =>
    setList((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))

  return [list, toggle, () => setList([])]
}
