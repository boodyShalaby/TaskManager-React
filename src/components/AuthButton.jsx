import { useAuth0 } from '@auth0/auth0-react'
import './AuthButton.css'

function AuthButton() {
  const { loginWithRedirect, logout, isAuthenticated, user, isLoading } = useAuth0()

  if (isLoading) {
    return (
      <div className="auth-loading">
        <span>Loading...</span>
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <div className="auth-user">
        <span className="user-info">
          Welcome, {user?.name || user?.email}
        </span>
        <button
          onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
          className="auth-button logout"
        >
          Logout
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => loginWithRedirect()}
      className="auth-button login"
    >
      Login
    </button>
  )
}

export default AuthButton