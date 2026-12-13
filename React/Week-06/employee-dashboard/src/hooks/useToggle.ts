import { useState } from 'react'

export function useToggle(initialValue = false) {
  const [value, setValue] = useState<boolean>(initialValue)

  function toggle() {
    setValue((prev) => !prev)
  }

  function enable() {
    setValue(true)
  }

  function disable() {
    setValue(false)
  }

  return { value, toggle, enable, disable }
}
