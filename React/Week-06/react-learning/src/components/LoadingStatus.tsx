import { useState } from 'react'
import Card from './Card'
import ErrorMessage from './ErrorMessage'

type RequestState = 'idle' | 'loading' | 'success' | 'error'

function LoadingStatus() {
  const [status, setStatus] = useState<RequestState>('success')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [loadedCount, setLoadedCount] = useState<number>(3)

  function handleSimulateLoading() {
    setStatus('loading')
    setErrorMessage(null)
  }

  function handleSimulateSuccess() {
    setStatus('success')
    setErrorMessage(null)
    setLoadedCount(3)
  }

  function handleSimulateError() {
    setStatus('error')
    setErrorMessage('Failed to fetch employee records from the server.')
    setLoadedCount(0)
  }

  // Render dedicated status UI using clear early conditions or helper switch.
  function renderStatusBody() {
    if (status === 'loading') {
      return (
        <div className="status-banner status-loading">
          Loading employee records...
        </div>
      )
    }

    if (status === 'error') {
      return (
        <ErrorMessage
          message={errorMessage}
          onDismiss={handleSimulateSuccess}
        />
      )
    }

    if (status === 'success' && loadedCount > 0) {
      return (
        <div className="status-banner status-success">
          Employees loaded successfully ({loadedCount} records).
        </div>
      )
    }

    return <p className="empty-message">No records to display.</p>
  }

  return (
    <Card className="exercise-card">
      <h2>Exercises 4 &amp; 5: Loading and Error States</h2>

      <div className="btn-group">
        <button type="button" className="btn" onClick={handleSimulateLoading}>
          Loading
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleSimulateSuccess}
        >
          Success
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleSimulateError}
        >
          Error
        </button>
      </div>

      {renderStatusBody()}
    </Card>
  )
}

export default LoadingStatus
