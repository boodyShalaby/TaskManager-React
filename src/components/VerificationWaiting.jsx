import { useEffect, useState, useCallback } from 'react'
import { useAuth0 } from '@auth0/auth0-react'

function VerificationWaiting({ onVerified }) {
  const { loginWithRedirect } = useAuth0()
  const [attempts, setAttempts] = useState(0)
  const [status, setStatus] = useState('Waiting for email verification...')
  const [isChecking, setIsChecking] = useState(false)

  const attemptSilentLogin = useCallback(async () => {
    setIsChecking(true)
    setAttempts((count) => count + 1)
    setStatus('Checking login status silently…')

    try {
      await loginWithRedirect({
        authorizationParams: {
          prompt: 'none'
        }
      })
    } catch (error) {
      setStatus(
        'Still waiting for verification. We will keep checking every 5 seconds.'
      )
      console.debug('Silent verification check failed:', error?.message || error)
    } finally {
      setIsChecking(false)
    }
  }, [loginWithRedirect])

  useEffect(() => {
    let isActive = true
    let intervalId

    const tick = async () => {
      if (!isActive) return
      await attemptSilentLogin()
    }

    tick()
    intervalId = window.setInterval(tick, 5000)

    return () => {
      isActive = false
      window.clearInterval(intervalId)
    }
  }, [attemptSilentLogin])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f3f4f6',
      padding: '24px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '540px',
        backgroundColor: '#ffffff',
        borderRadius: '28px',
        padding: '40px 32px',
        boxShadow: '0 28px 60px rgba(15, 23, 42, 0.08)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '52px', marginBottom: '18px' }}>📧</div>
        <h1 style={{ fontSize: '2rem', marginBottom: '14px', color: '#111827' }}>
          Verify your email
        </h1>
        <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#4b5563', marginBottom: '18px' }}>
          A verification link was sent to your inbox. Keep this page open while you verify your email.
        </p>
        <p style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '24px' }}>
          {status}
        </p>
        <button
          onClick={attemptSilentLogin}
          disabled={isChecking}
          style={{
            minWidth: '220px',
            padding: '14px 20px',
            borderRadius: '999px',
            border: 'none',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: isChecking ? 'not-allowed' : 'pointer',
            opacity: isChecking ? 0.65 : 1
          }}
        >
          {isChecking ? 'Checking now…' : 'Check again now'}
        </button>
        <p style={{ marginTop: '20px', color: '#6b7280', fontSize: '0.95rem' }}>
          If you don’t see the email, check your spam folder or resend from Auth0.
        </p>
        <p style={{ marginTop: '18px', color: '#9ca3af', fontSize: '0.88rem' }}>
          Attempts: {attempts}
        </p>
      </div>
    </div>
  )
}

export default VerificationWaiting
