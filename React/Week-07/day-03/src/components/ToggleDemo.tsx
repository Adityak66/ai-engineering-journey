import { useToggle } from '../hooks/useToggle'

function ToggleDemo() {
  // Multiple calls share the same Hook logic while maintaining independent state.
  const detailsToggle = useToggle(false)
  const formToggle = useToggle(false)
  const themeToggle = useToggle(false)

  return (
    <section className={`card ${themeToggle.value ? 'card-dark' : ''}`}>
      <h2>Exercise 3: Reusable useToggle Hook</h2>
      <p className="caption">
        Three independent toggles powered by one custom Hook.
      </p>

      <div className="btn-row">
        <button
          type="button"
          className="btn-primary"
          onClick={detailsToggle.toggle}
        >
          {detailsToggle.value ? 'Hide Details' : 'Show Details'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={formToggle.toggle}
        >
          {formToggle.value ? 'Close Note' : 'Open Note'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={themeToggle.toggle}
        >
          {themeToggle.value ? 'Light Card' : 'Dark Card'}
        </button>
      </div>

      {detailsToggle.value && (
        <p className="toggle-panel">
          Hello React Custom Hooks! Logic is shared, state stays isolated.
        </p>
      )}

      {formToggle.value && (
        <p className="toggle-panel">
          Secondary toggle state is managed independently.
        </p>
      )}
    </section>
  )
}

export default ToggleDemo
