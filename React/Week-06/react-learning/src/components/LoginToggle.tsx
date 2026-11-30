import { useState, type ChangeEvent, type FormEvent } from 'react'
import Card from './Card'

function LoginToggle() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
  const [username, setUsername] = useState<string>('')
  const [activeUser, setActiveUser] = useState<string>('User')

  function handleUsernameChange(event: ChangeEvent<HTMLInputElement>) {
    setUsername(event.target.value)
  }

  function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    // Prevent default browser form submission so the page does not reload.
    event.preventDefault()
    const trimmed = username.trim()
    setActiveUser(trimmed || 'User')
    setIsLoggedIn(true)
    setUsername('')
  }

  function handleLogout() {
    setIsLoggedIn(false)
  }

  return (
    <Card className="exercise-card">
      <h2>Exercise 1: Login / Logout</h2>
      <p className="status-label">
        Status: {isLoggedIn ? `Welcome back, ${activeUser}` : 'Please login'}
      </p>

      {isLoggedIn ? (
        <div className="btn-group">
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <form className="inline-form" onSubmit={handleLoginSubmit}>
          <input
            type="text"
            placeholder="Enter username"
            aria-label="Username"
            value={username}
            onChange={handleUsernameChange}
          />
          <button type="submit" className="btn">
            Login
          </button>
        </form>
      )}
    </Card>
  )
}

export default LoginToggle
