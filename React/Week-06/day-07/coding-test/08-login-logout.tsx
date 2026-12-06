import { useState } from 'react'

function LoginLogoutPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)

  return (
    <div>
      {isLoggedIn ? (
        <>
          <h2>Welcome back!</h2>
          <button type="button" onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </>
      ) : (
        <>
          <h2>Please login</h2>
          <button type="button" onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </>
      )}
    </div>
  )
}

export default LoginLogoutPanel
