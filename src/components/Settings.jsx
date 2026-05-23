import { useState } from 'react'
import './Settings.css'

function Settings() {
  const [settings, setSettings] = useState({
    theme: 'light',
    notifications: true,
    autoSave: false,
    language: 'en',
    timezone: 'UTC'
  })

  const handleSettingChange = (setting, value) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }

  const handleSave = () => {
    // In a real app, this would save to a backend or localStorage
    alert('Settings saved successfully!')
  }

  const handleReset = () => {
    setSettings({
      theme: 'light',
      notifications: true,
      autoSave: false,
      language: 'en',
      timezone: 'UTC'
    })
  }

  return (
    <div className="settings">
      <header className="settings-header">
        <h1>Settings</h1>
        <p>Customize your app experience</p>
      </header>

      <div className="settings-content">
        <div className="settings-section">
          <h2>Appearance</h2>
          <div className="setting-item">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              value={settings.theme}
              onChange={(e) => handleSettingChange('theme', e.target.value)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Notifications</h2>
          <div className="setting-item">
            <label htmlFor="notifications">Enable Notifications</label>
            <input
              id="notifications"
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => handleSettingChange('notifications', e.target.checked)}
            />
          </div>
        </div>

        <div className="settings-section">
          <h2>Behavior</h2>
          <div className="setting-item">
            <label htmlFor="autoSave">Auto-save tasks</label>
            <input
              id="autoSave"
              type="checkbox"
              checked={settings.autoSave}
              onChange={(e) => handleSettingChange('autoSave', e.target.checked)}
            />
          </div>
        </div>

        <div className="settings-section">
          <h2>Localization</h2>
          <div className="setting-item">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={settings.language}
              onChange={(e) => handleSettingChange('language', e.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          <div className="setting-item">
            <label htmlFor="timezone">Timezone</label>
            <select
              id="timezone"
              value={settings.timezone}
              onChange={(e) => handleSettingChange('timezone', e.target.value)}
            >
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="PST">Pacific Time</option>
              <option value="GMT">GMT</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h2>Data Management</h2>
          <div className="setting-item">
            <button className="export-btn">Export Data</button>
            <button className="import-btn">Import Data</button>
          </div>
          <div className="setting-item">
            <button className="danger-btn">Clear All Data</button>
          </div>
        </div>

        <div className="settings-actions">
          <button onClick={handleSave} className="save-settings-btn">
            Save Settings
          </button>
          <button onClick={handleReset} className="reset-btn">
            Reset to Defaults
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings