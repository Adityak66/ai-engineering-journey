import { useEffect, useRef, useState } from 'react'

function Stopwatch() {
  const [elapsed, setElapsed] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)

  // Store timer ID and start timestamp in refs so internal updates do not re-render.
  const intervalRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)

  function start() {
    // Prevent starting duplicate intervals if already running.
    if (intervalRef.current !== null) {
      return
    }
    startTimeRef.current = performance.now() - elapsed
    intervalRef.current = window.setInterval(() => {
      setElapsed(performance.now() - startTimeRef.current)
    }, 100)
    setIsRunning(true)
  }

  function stop() {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
      setElapsed(performance.now() - startTimeRef.current)
    }
    setIsRunning(false)
  }

  function reset() {
    stop()
    setElapsed(0)
  }

  // Ensure running intervals are cleared if the component unmounts.
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
      }
    }
  }, [])

  return (
    <section className="card">
      <h2>Exercise 2: Stopwatch with useRef</h2>
      <p className="stopwatch-readout">{(elapsed / 1000).toFixed(1)}s</p>
      <p className="caption">
        Status: <strong>{isRunning ? 'Running' : 'Stopped'}</strong>
      </p>

      <div className="btn-row">
        <button
          type="button"
          className="btn-primary"
          onClick={start}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={stop}
          disabled={!isRunning}
        >
          Stop
        </button>
        <button type="button" className="btn-secondary" onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  )
}

export default Stopwatch
