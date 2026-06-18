import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from './context/ThemeContext'
import { TaskProvider } from './context/TaskContext'
import './index.css'
import App from './App.jsx'
import VerificationWaiting from './components/VerificationWaiting.jsx'

function Auth0VerificationGate({ children }) {
  const { isLoading, error } = useAuth0()
  const [verificationResolved, setVerificationResolved] = useState(false)
  
  useEffect(() => {
    if (error && window.location.search.includes('error=')) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [error])

  const requiresEmailVerification = error?.message?.includes('Please verify your email')

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        padding: '24px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div className="loading-spinner" style={{ 
            width: '40px', 
            height: '40px', 
            border: '3px solid #e2e8f0', 
            borderTopColor: '#3b82f6', 
            borderRadius: '50%', 
            margin: '0 auto 12px',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ fontSize: '1rem' }}>Checking your session...</p>
        </div>
      </div>
    )
  }

  if (requiresEmailVerification && !verificationResolved) {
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
        // Audience is now handled manually in TaskContext.jsx calls
      }}
    >
      <Auth0VerificationGate>
        <ThemeProvider>
          <TaskProvider>
            <Toaster position="bottom-right" />
            <App />
          </TaskProvider>
        </ThemeProvider>
      </Auth0VerificationGate>
    </Auth0Provider>
  </StrictMode>,
)
