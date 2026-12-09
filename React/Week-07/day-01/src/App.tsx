import './App.css'
import ClockToggle from './components/ClockToggle'
import DependencyDemo from './components/DependencyDemo'
import EmployeeStorage from './components/EmployeeStorage'
import TitleCounter from './components/TitleCounter'

function App() {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1>useEffect &amp; Component Lifecycle</h1>
        <p>
          Synchronizing React state with browser titles, intervals, and localStorage.
        </p>
      </header>

      <main className="exercises-grid">
        <TitleCounter />
        <ClockToggle />

        <div className="full-width">
          <EmployeeStorage />
        </div>

        <div className="full-width">
          <DependencyDemo />
        </div>
      </main>
    </div>
  )
}

export default App
