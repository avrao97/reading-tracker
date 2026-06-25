import { useState, useEffect } from 'react'

// Keeps a piece of state in sync with localStorage.
// Works just like useState, but the value survives a page reload.
function useLocalStorage(key, initialValue) {
  // On first render, read from localStorage. If nothing is saved yet, use initialValue.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  // Whenever value changes, write the latest version to localStorage.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
