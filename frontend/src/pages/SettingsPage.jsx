import { Settings as SettingsIcon, Bell, Lock, Database, Zap, Save } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

function SettingsPage() {
  const [settings, setSettings] = useState({
    confidenceThreshold: 85,
    enableNotifications: true,
    autoSave: false,
    maxFileSize: 10,
    enableLogging: true,
    detectionMode: 'balanced'
  })

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <motion.div 
      className="settings-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Settings</h1>
        <p>Configure system preferences and detection parameters</p>
      </motion.div>

      <motion.div 
        className="settings-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Detection Settings */}
        <motion.div 
          className="settings-card"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
        >
          <div className="card-header">
            <SettingsIcon size={24} />
            <h3>Detection Settings</h3>
          </div>
          <div className="setting-item">
            <label>Confidence Threshold</label>
            <div className="slider-container">
              <input 
                type="range" 
                min="50" 
                max="99" 
                value={settings.confidenceThreshold}
                onChange={(e) => handleChange('confidenceThreshold', e.target.value)}
                className="slider"
              />
              <span className="slider-value">{settings.confidenceThreshold}%</span>
            </div>
            <p className="setting-description">
              Minimum confidence level required to flag an image as adversarial
            </p>
          </div>

          <div className="setting-item">
            <label>Detection Mode</label>
            <select 
              value={settings.detectionMode}
              onChange={(e) => handleChange('detectionMode', e.target.value)}
              className="select-input"
            >
              <option value="fast">Fast (Lower Accuracy)</option>
              <option value="balanced">Balanced (Recommended)</option>
              <option value="thorough">Thorough (Higher Accuracy)</option>
            </select>
            <p className="setting-description">
              Choose between speed and accuracy for detection
            </p>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div 
          className="settings-card"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
        >
          <div className="card-header">
            <Bell size={24} />
            <h3>Notifications</h3>
          </div>
          <div className="setting-item">
            <div className="toggle-container">
              <label>Enable Notifications</label>
              <label className="toggle">
                <input 
                  type="checkbox" 
                  checked={settings.enableNotifications}
                  onChange={(e) => handleChange('enableNotifications', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <p className="setting-description">
              Get alerts when adversarial attacks are detected
            </p>
          </div>
        </motion.div>

        {/* Storage Settings */}
        <motion.div 
          className="settings-card"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
        >
          <div className="card-header">
            <Database size={24} />
            <h3>Storage & Data</h3>
          </div>
          <div className="setting-item">
            <div className="toggle-container">
              <label>Auto-save Results</label>
              <label className="toggle">
                <input 
                  type="checkbox" 
                  checked={settings.autoSave}
                  onChange={(e) => handleChange('autoSave', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <p className="setting-description">
              Automatically save detection results to local storage
            </p>
          </div>

          <div className="setting-item">
            <label>Maximum File Size</label>
            <div className="input-group">
              <input 
                type="number" 
                min="1" 
                max="50"
                value={settings.maxFileSize}
                onChange={(e) => handleChange('maxFileSize', e.target.value)}
                className="number-input"
              />
              <span>MB</span>
            </div>
            <p className="setting-description">
              Maximum allowed file size for upload
            </p>
          </div>

          <div className="setting-item">
            <div className="toggle-container">
              <label>Enable Logging</label>
              <label className="toggle">
                <input 
                  type="checkbox" 
                  checked={settings.enableLogging}
                  onChange={(e) => handleChange('enableLogging', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
            <p className="setting-description">
              Keep logs of all detection activities
            </p>
          </div>
        </motion.div>

        {/* System Info */}
        <motion.div 
          className="settings-card"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
        >
          <div className="card-header">
            <Zap size={24} />
            <h3>System Information</h3>
          </div>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Version</span>
              <span className="info-value">1.0.0</span>
            </div>
            <div className="info-item">
              <span className="info-label">Backend Status</span>
              <span className="info-value status-online">Online</span>
            </div>
            <div className="info-item">
              <span className="info-label">API Endpoint</span>
              <span className="info-value">localhost:5000</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total Scans Today</span>
              <span className="info-value">1,234</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        className="settings-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <motion.button 
          className="btn-secondary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Reset to Defaults
        </motion.button>
        <motion.button 
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Save size={20} />
          Save Settings
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

export default SettingsPage
