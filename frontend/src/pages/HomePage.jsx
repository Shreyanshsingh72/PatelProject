import { Shield, Zap, Lock, TrendingUp, ArrowRight, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function HomePage() {
  const features = [
    {
      icon: Shield,
      title: 'Advanced Detection',
      description: 'State-of-the-art algorithms to detect FGSM, PGD, DeepFool, and C&W attacks'
    },
    {
      icon: Zap,
      title: 'Real-time Analysis',
      description: 'Lightning-fast detection with sub-second response times'
    },
    {
      icon: Lock,
      title: 'Secure & Private',
      description: 'Your data stays secure with end-to-end encryption'
    },
    {
      icon: TrendingUp,
      title: 'High Accuracy',
      description: '98.2% success rate in detecting adversarial attacks'
    }
  ]

  const capabilities = [
    'FGSM Attack Detection',
    'PGD Attack Detection',
    'DeepFool Attack Detection',
    'C&W Attack Detection',
    'BIM Attack Detection',
    'Real-time Confidence Scoring'
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    hover: {
      scale: 1.05,
      y: -10,
      transition: { duration: 0.3 }
    }
  }

  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <motion.div 
      className="home-page"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div className="hero-content" variants={itemVariants}>
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Shield size={16} />
            <span>AI-Powered Security</span>
          </motion.div>
          <motion.h1 
            className="hero-title"
            variants={itemVariants}
          >
            Protect Your Models from
            <span className="gradient-text"> Adversarial Attacks</span>
          </motion.h1>
          <motion.p 
            className="hero-description"
            variants={itemVariants}
          >
            Advanced detection system using cutting-edge machine learning to identify and analyze 
            adversarial attacks on image classification models. Ensure your AI systems stay secure.
          </motion.p>
          <motion.div 
            className="hero-actions"
            variants={itemVariants}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/detection" className="btn-hero-primary">
                Start Detection
                <ArrowRight size={20} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/methods" className="btn-hero-secondary">
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="hero-visual">
          <motion.div 
            className="floating-card card-1"
            variants={floatVariants}
            animate="animate"
            whileHover={{ scale: 1.1 }}
          >
            <Shield size={40} />
            <div className="card-text">
              <div className="card-title">Detection Active</div>
              <div className="card-value">99.8% Accuracy</div>
            </div>
          </motion.div>
          <motion.div 
            className="floating-card card-2"
            variants={floatVariants}
            animate="animate"
            whileHover={{ scale: 1.1 }}
            style={{ animationDelay: '1s' }}
          >
            <TrendingUp size={40} />
            <div className="card-text">
              <div className="card-title">Scans Today</div>
              <div className="card-value">1,234</div>
            </div>
          </motion.div>
          <motion.div 
            className="floating-card card-3"
            variants={floatVariants}
            animate="animate"
            whileHover={{ scale: 1.1 }}
            style={{ animationDelay: '2s' }}
          >
            <Zap size={40} />
            <div className="card-text">
              <div className="card-title">Avg Response</div>
              <div className="card-value">1.2s</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <motion.section 
        className="features-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Powerful Features
        </motion.h2>
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Everything you need to secure your AI models
        </motion.p>
        <motion.div 
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div 
                key={idx} 
                className="feature-card"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.div 
                  className="feature-icon"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon size={32} />
                </motion.div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </motion.section>

      {/* Capabilities Section */}
      <motion.section 
        className="capabilities-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="capabilities-content">
          <motion.div 
            className="capabilities-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Comprehensive Attack Detection</h2>
            <p>
              Our system uses multiple detection methodologies to identify various types of 
              adversarial attacks with industry-leading accuracy.
            </p>
            <motion.ul 
              className="capabilities-list"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {capabilities.map((capability, idx) => (
                <motion.li 
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                >
                  <CheckCircle size={20} />
                  <span>{capability}</span>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/detection" className="btn-capabilities">
                Try Detection Now
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
          <motion.div 
            className="capabilities-visual"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="stats-showcase">
              <motion.div 
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="stat-number">98.2%</div>
                <div className="stat-label">Detection Accuracy</div>
              </motion.div>
              <motion.div 
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="stat-number">1.2s</div>
                <div className="stat-label">Avg Processing Time</div>
              </motion.div>
              <motion.div 
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="stat-number">5+</div>
                <div className="stat-label">Attack Types</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="cta-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Ready to Secure Your AI Models?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Start detecting adversarial attacks in seconds
        </motion.p>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link to="/detection" className="btn-cta">
            Get Started Now
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </motion.section>
    </motion.div>
  )
}

export default HomePage
