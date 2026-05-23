import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react'
import './index.css'
import App from './App.jsx'
import VerificationWaiting from './components/VerificationWaiting.jsx'

function Auth0VerificationGate({ children }) {
  const { isLoading, error } = useAuth0()
  const requiresEmailVerification = error?.message?.includes('Please verify your email')
  const [verificationResolved, setVerificationResolved] = useState(false)

  useEffect(() => {
    if (requiresEmailVerification) {
      setVerificationResolved(false)
    }
  }, [requiresEmailVerification])

  const showVerificationScreen = requiresEmailVerification && !verificationResolved

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc',
        color: '#1f2937',
        padding: '24px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '32px', marginBottom: '12px' }}>⏳</div>
          <p style={{ fontSize: '1rem' }}>Checking your authentication status…</p>
        </div>
      </div>
    )
  }

  if (showVerificationScreen) {
    return (
      <VerificationWaiting
        onVerified={() => setVerificationResolved(true)}
      />
    )
  }

  return children
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
        // scope: import.meta.env.VITE_AUTH0_SCOPE || 'openid profile email'
      }}
    >
      <Auth0VerificationGate>
        <App />
      </Auth0VerificationGate>
    </Auth0Provider>
  </StrictMode>,
)
