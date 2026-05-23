import { Link, useLocation } from 'react-router-dom'
import AuthButton from './AuthButton'
import './Navigation.css'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h2>TaskManager</h2>
        </div>

        <ul className="nav-links">
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              <span className="nav-icon">📋</span>
              Tasks
            </Link>
          </li>
          <li>
            <Link
              to="/profile"
              className={location.pathname === '/profile' ? 'nav-link active' : 'nav-link'}
            >
              <span className="nav-icon">👤</span>
              Profile
            </Link>
          </li>
          <li>
            <Link
              to="/settings"
              className={location.pathname === '/settings' ? 'nav-link active' : 'nav-link'}
            >
              <span className="nav-icon">⚙️</span>
              Settings
            </Link>
          </li>
        </ul>

        <div className="nav-auth">
          <AuthButton />
        </div>
      </div>
    </nav>
  )
}

export default Navigation