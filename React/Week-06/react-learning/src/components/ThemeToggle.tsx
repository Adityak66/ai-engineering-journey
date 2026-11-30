import { useState } from 'react'
import Card from './Card'

function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false)

  function handleToggleTheme() {
    setIsDarkMode((prev) => !prev)
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 3: Dark / Light Mode</h2>

      <div className={`theme-box ${isDarkMode ? 'theme-dark' : 'theme-light'}`}>
        <div className="theme-header">
          <strong>{isDarkMode ? 'Dark mode' : 'Light mode'}</strong>
          <button type="button" className="btn" onClick={handleToggleTheme}>
            Toggle
          </button>
        </div>
        <p>This is your React application preview panel.</p>
      </div>
    </Card>
  )
}

export default ThemeToggle
