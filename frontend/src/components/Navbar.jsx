import { Link, useLocation } from 'react-router-dom'
import { Shield, Home, Activity, BarChart3, BookOpen, Settings, Sun, Moon, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()
  const { logout, user } = useAuth()

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Detection', path: '/detection', icon: Activity },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Methods', path: '/methods', icon: BookOpen },
    { name: 'Settings', path: '/settings', icon: Settings }
  ]

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
    >
      <div className="navbar-content">
        <Link to="/" className="navbar-logo">
          <motion.div
            whileHover={{ rotate: 360, scale: 1.2 }}
            transition={{ duration: 0.6 }}
          >
            <Shield size={28} />
          </motion.div>
          <span className="logo-text">
            <span className="logo-main">Adversarial Detection</span>
            <span className="logo-sub">AI Security System</span>
          </span>
        </Link>

        <div className="nav-links">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={20} />
                  </motion.div>
                  <span>{item.name}</span>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div 
          className="nav-status"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/* User Info */}
          {user && (
            <motion.div 
              className="user-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="user-email">{user.email}</span>
            </motion.div>
          )}

          {/* Theme Toggle Button */}
          <motion.button
            className="theme-toggle"
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'dark' ? 0 : 180 }}
              transition={{ duration: 0.5 }}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.div>
          </motion.button>

          {/* Logout Button */}
          <motion.button
            className="logout-btn"
            onClick={logout}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Logout"
          >
            <LogOut size={20} />
          </motion.button>

          <div className="status-indicator">
            <motion.div 
              className="status-dot"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>
            <span>System Online</span>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}

export default Navbar
