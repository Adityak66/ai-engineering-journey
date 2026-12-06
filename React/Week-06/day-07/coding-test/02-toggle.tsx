import { useState } from 'react'

function ToggleInfo() {
  const [isVisible, setIsVisible] = useState<boolean>(false)

  return (
    <div>
      <button type="button" onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? 'Hide information' : 'Show information'}
      </button>

      {isVisible && (
        <p>Employee directory data is synced with React state.</p>
      )}
    </div>
  )
}

export default ToggleInfo
