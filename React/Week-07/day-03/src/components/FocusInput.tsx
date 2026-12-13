import { useRef, useState } from 'react'

function FocusInput() {
  const inputRef = useRef<HTMLInputElement>(null)
  const renderCountRef = useRef<number>(0)
  const [note, setNote] = useState<string>('')
  const [trackedRefClicks, setTrackedRefClicks] = useState<number>(0)

  // Track non-UI clicks in a ref; reading/updating inside event handler avoids render side effects.
  function handleFocusClick() {
    inputRef.current?.focus()
  }

  function handleIncrementRefOnly() {
    renderCountRef.current += 1
    console.log('Ref updated without triggering re-render:', renderCountRef.current)
  }

  function handleSyncRefDisplay() {
    setTrackedRefClicks(renderCountRef.current)
  }

  return (
    <section className="card">
      <h2>DOM Ref &amp; Mutable Ref Demo</h2>
      <p className="caption">
        Focus the input directly via <code>useRef</code> or compare non-rendering ref mutations.
      </p>

      <div className="inline-row">
        <input
          ref={inputRef}
          type="text"
          value={note}
          placeholder="Click Focus Input to target me..."
          onChange={(e) => setNote(e.target.value)}
        />
        <button type="button" className="btn-primary" onClick={handleFocusClick}>
          Focus Input
        </button>
      </div>

      <div className="btn-row">
        <button type="button" className="btn-secondary" onClick={handleIncrementRefOnly}>
          Increment Ref (Silent)
        </button>
        <button type="button" className="btn-secondary" onClick={handleSyncRefDisplay}>
          Read Ref Snapshot ({trackedRefClicks})
        </button>
      </div>
    </section>
  )
}

export default FocusInput
