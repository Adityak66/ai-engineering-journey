import { useEffect, useState } from 'react'

function TitleCounter() {
  const [count, setCount] = useState<number>(0)

  // Synchronize the external browser document title whenever count changes.
  useEffect(() => {
    document.title = `Count: ${count}`
  }, [count])

  return (
    <section className="card">
      <h2>Exercise 1: Document Title Counter</h2>
      <p className="metric-display">Count: {count}</p>
      <p className="caption">
        Browser tab title synced to: <code>Count: {count}</code>
      </p>

      <div className="btn-row">
        <button
          type="button"
          className="btn-primary"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Increment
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

export default TitleCounter
