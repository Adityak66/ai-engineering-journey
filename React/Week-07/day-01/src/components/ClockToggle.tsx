import { useState } from 'react'
import DigitalClock from './DigitalClock'

function ClockToggle() {
  const [showClock, setShowClock] = useState<boolean>(true)

  return (
    <section className="card">
      <h2>Exercises 2 &amp; 3: Digital Clock &amp; Cleanup</h2>
      <p className="caption">
        Toggle mounting to observe interval setup and cleanup in the console.
      </p>

      <div className="btn-row">
        <button
          type="button"
          className="btn-primary"
          onClick={() => setShowClock((prev) => !prev)}
        >
          {showClock ? 'Hide Clock' : 'Show Clock'}
        </button>
      </div>

      {showClock ? (
        <DigitalClock />
      ) : (
        <p className="unmounted-note">
          Clock unmounted. Interval has been cleaned up.
        </p>
      )}
    </section>
  )
}

export default ClockToggle
