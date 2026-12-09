import { useEffect, useState } from 'react'

function DependencyDemo() {
  const [count, setCount] = useState<number>(0)
  // Stale snapshot captured at mount time, illustrating an omitted dependency ([]).
  const [staleTitle] = useState<string>('Count: 0')
  const [syncedTitle, setSyncedTitle] = useState<string>('Count: 0')

  // Correct reactive dependency: runs whenever count changes and cleans up timer.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setSyncedTitle(`Count: ${count}`)
    }, 0)

    return () => {
      clearTimeout(timerId)
    }
  }, [count])

  return (
    <section className="card">
      <h2>Exercise 5: Dependency Array Comparison</h2>
      <p className="metric-display">Current count: {count}</p>

      <div className="comparison-grid">
        <div className="comparison-box stale-box">
          <span className="comparison-label">Missing dependency: []</span>
          <p className="comparison-value">{staleTitle}</p>
          <p className="caption">Title stays frozen at initial mount value.</p>
        </div>

        <div className="comparison-box synced-box">
          <span className="comparison-label">Correct dependency: [count]</span>
          <p className="comparison-value">{syncedTitle}</p>
          <p className="caption">Title stays synchronized with every state update.</p>
        </div>
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn-primary"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Increment count
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </section>
  )
}

export default DependencyDemo
