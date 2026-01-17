import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMicrophone,
  FaBrain,
  FaChartLine,
  FaShieldAlt,
  FaPlay,
  FaArrowRight,
  FaCheckCircle,
  FaUserMd,
  FaClock,
  FaGlobe,
  FaAward,
  FaUsers,
  FaRocket,
  FaLightbulb,
  FaHeartbeat,
  FaWaveSquare
} from 'react-icons/fa';
import Layout from '../components/Layout';

const Home = () => {
  const features = [
    {
      icon: <FaMicrophone className="text-3xl" />,
      title: 'Voice Recording',
      description: 'Simple 30-second voice capture using your device microphone with real-time waveform visualization.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <FaBrain className="text-3xl" />,
      title: 'AI Analysis',
      description: 'Advanced SVM machine learning model trained on clinical data detects subtle voice biomarkers.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <FaChartLine className="text-3xl" />,
      title: 'Detailed Results',
      description: 'Comprehensive analysis with confidence scores, feature breakdown, and historical tracking.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: 'Privacy First',
      description: 'Your voice data is processed locally and never stored. HIPAA-compliant security standards.',
      color: 'from-amber-500 to-orange-500'
    }
  ];

  const stats = [
    { value: '94%', label: 'Detection Accuracy', icon: <FaCheckCircle />, color: 'from-emerald-500 to-green-500' },
    { value: '50K+', label: 'Tests Completed', icon: <FaUsers />, color: 'from-blue-500 to-cyan-500' },
    { value: '<30s', label: 'Analysis Time', icon: <FaClock />, color: 'from-purple-500 to-pink-500' },
    { value: '120+', label: 'Countries Served', icon: <FaGlobe />, color: 'from-amber-500 to-orange-500' }
  ];

  const steps = [
    {
      number: '01',
      title: 'Record Your Voice',
      description: 'Click the microphone and speak naturally for 30 seconds. Read our sample text or describe your day.',
      icon: <FaMicrophone />
    },
    {
      number: '02',
      title: 'AI Analyzes Patterns',
      description: 'Our model extracts 132+ vocal biomarkers including jitter, shimmer, and harmonic-to-noise ratio.',
      icon: <FaWaveSquare />
    },
    {
      number: '03',
      title: 'Get Your Results',
      description: 'Receive a detailed report with confidence scores and recommendations within seconds.',
      icon: <FaChartLine />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Layout showFooter={true}>
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-float delay-200" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-float delay-400" />

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-3 px-5 py-2.5 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-full mb-8 backdrop-blur-sm"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
              <span className="text-sm font-medium text-indigo-200">AI-Powered Medical Analysis</span>
              <span className="px-2 py-0.5 text-xs font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-full">NEW</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="heading-display mb-6">
              <span className="text-white">Detect Parkinson's</span>
              <br />
              <span className="gradient-text-animated">Through Your Voice</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Revolutionary AI technology analyzes vocal patterns to detect early signs
              of Parkinson's disease with clinical-grade accuracy. Non-invasive, fast, and free.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/record" className="btn-cta btn-xl">
                  <FaPlay />
                  <span>Start Free Test</span>
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link to="/about" className="btn-glass btn-lg">
                  <span>Learn More</span>
                  <FaArrowRight />
                </Link>
              </motion.div>
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16 flex flex-wrap items-center justify-center gap-8"
            >
              <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <FaShieldAlt className="text-emerald-400 text-lg" />
                <span className="text-sm text-slate-300 font-medium">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <FaUserMd className="text-blue-400 text-lg" />
                <span className="text-sm text-slate-300 font-medium">Clinically Validated</span>
              </div>
              <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <FaAward className="text-amber-400 text-lg" />
                <span className="text-sm text-slate-300 font-medium">Research-Backed</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Brain Animation */}
          <motion.div
            className="absolute right-10 top-1/4 hidden xl:block"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <div className="w-72 h-72 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-8 bg-gradient-to-br from-indigo-500/40 to-purple-500/40 rounded-full blur-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 flex items-center justify-center rotate-12">
                  <FaBrain className="text-indigo-400 text-5xl animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-3 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full"
              animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="stat-card text-center"
                style={{
                  '--stat-color': index === 0 ? 'rgba(16, 185, 129, 0.2)' :
                                  index === 1 ? 'rgba(59, 130, 246, 0.2)' :
                                  index === 2 ? 'rgba(168, 85, 247, 0.2)' :
                                  'rgba(245, 158, 11, 0.2)',
                  '--stat-color-end': index === 0 ? 'rgba(5, 150, 105, 0.15)' :
                                      index === 1 ? 'rgba(6, 182, 212, 0.15)' :
                                      index === 2 ? 'rgba(236, 72, 153, 0.15)' :
                                      'rgba(234, 88, 12, 0.15)'
                }}
              >
                <div className={`stat-icon bg-gradient-to-br ${stat.color} text-white mx-auto`}>
                  {stat.icon}
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-28 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="badge badge-primary mb-4">
              <FaLightbulb className="text-sm" />
              <span>Advanced Technology</span>
            </span>
            <h2 className="heading-xl text-white mb-4">
              Powered by <span className="gradient-text">Cutting-Edge AI</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              State-of-the-art machine learning algorithms trained on
              thousands of clinical voice samples
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="feature-card group"
              >
                <div className={`feature-icon bg-gradient-to-br ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-28 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl translate-x-1/2" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="badge badge-primary mb-4">
              <FaRocket className="text-sm" />
              <span>Simple Process</span>
            </span>
            <h2 className="heading-xl text-white mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Three simple steps to get your voice analysis results
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 z-0">
                    <div className="h-full bg-gradient-to-r from-indigo-500/50 to-transparent -translate-x-8" />
                    <motion.div
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      initial={{ width: '0%' }}
                      whileInView={{ width: '60%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                    />
                  </div>
                )}

                <div className="glass-card-neon p-8 relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-500/30">
                      {step.icon}
                    </div>
                    <span className="text-5xl font-bold text-white/10 font-['Space_Grotesk']">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 font-['Space_Grotesk']">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem]"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-40" />

            {/* Animated Glow */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative px-8 py-20 md:px-20 md:py-24 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
                  <FaHeartbeat className="text-white" />
                  <span className="text-white/90 text-sm font-medium">Take Control of Your Health</span>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-['Space_Grotesk']">
                  Ready to Test Your Voice?
                </h2>
                <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl mx-auto">
                  Join thousands who have already taken control of their health.
                  It's free, fast, and completely private.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/record"
                      className="btn-3d btn-lg bg-white hover:bg-white text-indigo-600"
                      style={{ background: 'white', color: '#4f46e5' }}
                    >
                      <FaMicrophone />
                      <span>Start Voice Analysis</span>
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                    <Link to="/about" className="btn-ghost text-white hover:bg-white/10">
                      <span>Learn More</span>
                      <FaArrowRight />
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 border-amber-500/20"
          >
            <div className="flex items-start space-x-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center flex-shrink-0 border border-amber-500/20">
                <FaUserMd className="text-amber-400 text-xl" />
              </div>
              <div>
                <h4 className="text-amber-300 font-semibold text-lg mb-2 font-['Space_Grotesk']">Medical Disclaimer</h4>
                <p className="text-slate-400 leading-relaxed">
                  This tool is designed for informational and screening purposes only. It is not a
                  diagnostic device and should not replace professional medical evaluation. If you
                  have concerns about Parkinson's disease or any neurological condition, please
                  consult with a qualified healthcare provider.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
