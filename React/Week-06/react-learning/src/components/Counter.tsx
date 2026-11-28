import { useState } from 'react'
import Card from './Card'

function Counter() {
  const [count, setCount] = useState<number>(0)

  // Functional update ensures multiple queued increments read the latest state snapshot.
  function handleIncrementThree() {
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 1: Counter</h2>
      <p className="counter-value">Count: {count}</p>

      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Increment
        </button>
        <button
          type="button"
          className="btn"
          onClick={handleIncrementThree}
        >
          Add 3
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setCount((prev) => prev - 1)}
        >
          Decrement
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </Card>
  )
}

export default Counter
