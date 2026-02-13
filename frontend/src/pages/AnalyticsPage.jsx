import { BarChart3, TrendingUp, Activity, Shield, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'

function AnalyticsPage() {
  const stats = [
    { label: 'Total Scans', value: '1,234', change: '+12%', icon: Activity, trend: 'up' },
    { label: 'Attacks Detected', value: '89', change: '+5%', icon: AlertTriangle, trend: 'up' },
    { label: 'Success Rate', value: '98.2%', change: '+0.5%', icon: TrendingUp, trend: 'up' },
    { label: 'Avg Response', value: '1.2s', change: '-0.1s', icon: Shield, trend: 'down' }
  ]

  const recentScans = [
    { id: 1, filename: 'sample_image_1.jpg', result: 'Clean', confidence: '96.5%', time: '2 mins ago' },
    { id: 2, filename: 'test_input.png', result: 'Adversarial', confidence: '89.2%', time: '15 mins ago' },
    { id: 3, filename: 'validation_img.jpg', result: 'Clean', confidence: '98.1%', time: '1 hour ago' },
    { id: 4, filename: 'attack_test.png', result: 'Adversarial', confidence: '92.7%', time: '2 hours ago' },
    { id: 5, filename: 'normal_photo.jpg', result: 'Clean', confidence: '99.3%', time: '3 hours ago' }
  ]

  const attackTypes = [
    { name: 'FGSM', count: 34, percentage: 38 },
    { name: 'PGD', count: 28, percentage: 31 },
    { name: 'DeepFool', count: 18, percentage: 20 },
    { name: 'C&W', count: 9, percentage: 11 }
  ]

  return (
    <motion.div 
      className="analytics-page"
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
        <h1>Analytics Dashboard</h1>
        <p>Monitor system performance and detection statistics</p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div 
        className="stats-overview"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <motion.div 
              key={idx} 
              className="stat-box"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="stat-icon">
                <Icon size={24} />
              </div>
              <div className="stat-content">
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
                <div className={`stat-change ${stat.trend}`}>
                  <TrendingUp size={16} />
                  {stat.change}
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div 
        className="analytics-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {/* Recent Scans */}
        <div className="analytics-card">
          <h3>Recent Scans</h3>
          <div className="scans-table">
            <div className="table-header">
              <span>Filename</span>
              <span>Result</span>
              <span>Confidence</span>
              <span>Time</span>
            </div>
            {recentScans.map((scan) => (
              <div key={scan.id} className="table-row">
                <span className="filename">{scan.filename}</span>
                <span className={`result ${scan.result === 'Clean' ? 'safe' : 'danger'}`}>
                  {scan.result}
                </span>
                <span className="confidence">{scan.confidence}</span>
                <span className="time">{scan.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Attack Types Distribution */}
        <div className="analytics-card">
          <h3>Attack Types Distribution</h3>
          <div className="attack-distribution">
            {attackTypes.map((attack, idx) => (
              <div key={idx} className="attack-item">
                <div className="attack-header">
                  <span className="attack-name">{attack.name}</span>
                  <span className="attack-count">{attack.count} attacks</span>
                </div>
                <div className="attack-bar">
                  <div 
                    className="attack-fill" 
                    style={{ width: `${attack.percentage}%` }}
                  ></div>
                </div>
                <span className="attack-percentage">{attack.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div 
        className="performance-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <h3>Performance Metrics</h3>
        <div className="metrics-grid">
          {[
            { icon: BarChart3, label: 'Total Images Processed', value: '12,458' },
            { icon: Shield, label: 'Detection Accuracy', value: '98.2%' },
            { icon: Activity, label: 'Uptime', value: '99.9%' }
          ].map((metric, idx) => {
            const Icon = metric.icon
            return (
              <motion.div 
                key={idx}
                className="metric-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + idx * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                >
                  <Icon size={32} />
                </motion.div>
                <div className="metric-label">{metric.label}</div>
                <div className="metric-value">{metric.value}</div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AnalyticsPage
