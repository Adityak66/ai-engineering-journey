import { useState, type ChangeEvent } from 'react'
import Card from './Card'

function PasswordToggle() {
  const [password, setPassword] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value)
  }

  function handleToggleVisibility() {
    setShowPassword((prev) => !prev)
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 2: Show / Hide Password</h2>

      <div className="password-row">
        <label htmlFor="passwordInput">Password:</label>
        <input
          id="passwordInput"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
          value={password}
          onChange={handlePasswordChange}
        />
        <button
          type="button"
          className="btn btn-outline"
          onClick={handleToggleVisibility}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      <p className="helper-text">
        Characters entered: {password.length} ({showPassword ? 'Visible' : 'Masked'})
      </p>
    </Card>
  )
}

export default PasswordToggle
