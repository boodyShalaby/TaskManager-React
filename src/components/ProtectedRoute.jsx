import { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useLocation } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0()
  const location = useLocation()
  const [hasRedirected, setHasRedirected] = useState(false)

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !hasRedirected) {
      setHasRedirected(true)
      loginWithRedirect({ appState: { returnTo: location.pathname } })
    }
  }, [isLoading, isAuthenticated, hasRedirected, loginWithRedirect, location.pathname])

  if (isLoading || !isAuthenticated) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Redirecting to login...</div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute