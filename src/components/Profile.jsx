import { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import './Profile.css'

function Profile() {
  const { user, isLoading, isAuthenticated, getAccessTokenSilently } = useAuth0()
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    bio: 'Task management enthusiast who loves staying organized and productive.',
    avatar: ''
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({ ...profile })
  const [apiResponse, setApiResponse] = useState(null)
  const [apiError, setApiError] = useState(null)

  // Function to get access token and make API requests to the backend
  const callBackendAPI = async (endpoint, options = {}) => {
    try {
      console.log('Requesting access token with audience: /api/hello')
      const token = await getAccessTokenSilently();
      console.log('Access token received:', token ? `${token.substring(0, 20)}...` : 'null')
      
      const response = await fetch(`http://localhost:8080/TaskManager-0.0.1-SNAPSHOT/api${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      })
      
      if (!response.ok) {
        const errorBody = await response.text()
        throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorBody}`)
      }
      
      const contentType = response.headers.get('content-type') || ''
      if (contentType.includes('application/json')) {
        return await response.json()
      }

      const text = await response.text()
      try {
        return JSON.parse(text)
      } catch {
        return text
      }
    } catch (error) {
      console.error('Error calling backend API:', error)
      throw error
    }
  }

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading profile...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="profile">
        <header className="profile-header">
          <h1>Profile</h1>
          <p>Please sign in to view your profile details.</p>
        </header>
      </div>
    )
  }

  useEffect(() => {
    if (!isLoading && isAuthenticated && user && !profile.name) {
      const initialProfile = {
        name: user.name || user.nickname || 'User',
        email: user.email || 'Not provided',
        bio: profile.bio || 'Task management enthusiast who loves staying organized and productive.',
        avatar: user.picture || ''
      }

      setProfile(initialProfile)
      setEditForm(initialProfile)
    }
  }, [isLoading, isAuthenticated, user, profile.name, profile.bio])

  // Test backend API call with access token
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      const testBackendCall = async () => {
        try {
          const data = await callBackendAPI('/hello')
          console.log('Backend response:', data)
          setApiResponse(data)
          setApiError(null)
        } catch (error) {
          console.error('Failed to call backend:', error)
          setApiError(error.message)
          setApiResponse(null)
        }
      }
      
      testBackendCall()
    }
  }, [isLoading, isAuthenticated, getAccessTokenSilently])

  const handleSave = () => {
    setProfile({ ...editForm })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm({ ...profile })
    setIsEditing(false)
  }

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="profile">
      <header className="profile-header">
        <h1>Profile</h1>
        <p>Manage your personal information</p>
      </header>

      <div className="profile-content">
        <div className="avatar-section">
          <div className="avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          {isEditing && (
            <button className="change-avatar-btn">Change Avatar</button>
          )}
        </div>

        <div className="profile-details">
          {isEditing ? (
            <div className="edit-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={editForm.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  value={editForm.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  rows="4"
                />
              </div>

              <div className="form-actions">
                <button onClick={handleSave} className="save-btn">Save Changes</button>
                <button onClick={handleCancel} className="cancel-btn">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <div className="info-item">
                <label>Name:</label>
                <span>{profile.name}</span>
              </div>

              <div className="info-item">
                <label>Email:</label>
                <span>{profile.email}</span>
              </div>

              <div className="info-item">
                <label>Bio:</label>
                <span>{profile.bio}</span>
              </div>

              <button onClick={() => setIsEditing(true)} className="edit-btn">
                Edit Profile
              </button>
            </div>
          )}
        </div>

        <div className="api-response-section" style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
          <h3>Backend API Response:</h3>
          {apiError && (
            <div style={{ color: 'red', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '3px' }}>
              <strong>Error:</strong> {apiError}
            </div>
          )}
          {apiResponse && (
            <pre style={{ backgroundColor: 'white', padding: '10px', borderRadius: '3px', overflow: 'auto' }}>
              {JSON.stringify(apiResponse, null, 2)}
            </pre>
          )}
          {!apiResponse && !apiError && (
            <p style={{ color: '#999' }}>Loading response...</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile






