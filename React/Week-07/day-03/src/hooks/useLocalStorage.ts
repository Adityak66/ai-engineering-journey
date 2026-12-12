import { useEffect, useState } from 'react'

// Generic hook synchronizing React state with browser localStorage.
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate?: (parsed: unknown) => T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key)
      if (storedValue === null) {
        return initialValue
      }
      const parsed: unknown = JSON.parse(storedValue)
      return validate ? validate(parsed) : (parsed as T)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Storage error:', error)
    }
  }, [key, value])

  return [value, setValue] as const
}
