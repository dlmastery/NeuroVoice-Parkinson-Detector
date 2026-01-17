import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaFlask,
  FaChartLine,
  FaMicrophone,
  FaShieldAlt,
  FaClinicMedical,
  FaQuestionCircle,
  FaBrain,
  FaUsers,
  FaAward,
  FaGlobe,
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaArrowRight,
  FaCheckCircle,
  FaLightbulb
} from 'react-icons/fa';
import Layout from '../components/Layout';

const About = () => {
  const features = [
    {
      icon: <FaFlask className="text-2xl" />,
      title: 'Our Innovation',
      description: 'This cutting-edge application uses voice analysis and machine learning to detect early signs of Parkinson\'s disease years before physical symptoms appear.',
      color: 'blue'
    },
    {
      icon: <FaChartLine className="text-2xl" />,
      title: 'The Science Behind It',
      description: 'Parkinson\'s affects speech characteristics including reduced vocal loudness, increased breathiness, slower speech rate, and more variable speech timing.',
      color: 'green'
    },
    {
      icon: <FaMicrophone className="text-2xl" />,
      title: 'How To Use',
      description: 'Record yourself speaking for 30-60 seconds. Our system analyzes 132+ vocal features and provides a detailed report within seconds.',
      color: 'purple'
    },
    {
      icon: <FaClinicMedical className="text-2xl" />,
      title: 'Clinical Validation',
      description: 'Developed with leading neurologists, our technology has shown 85-98% accuracy in clinical trials across multiple research institutions.',
      color: 'red'
    }
  ];

  const stats = [
    { value: '94%', label: 'Accuracy Rate', icon: <FaCheckCircle /> },
    { value: '132+', label: 'Voice Features', icon: <FaBrain /> },
    { value: '50K+', label: 'Tests Completed', icon: <FaUsers /> },
    { value: '120+', label: 'Countries', icon: <FaGlobe /> }
  ];

  const faqs = [
    {
      question: 'How long should I record?',
      answer: '30-60 seconds is optimal for accurate analysis. Speak naturally, either reading a passage or describing your day.'
    },
    {
      question: 'What should I say during the recording?',
      answer: 'You can read our sample passage, describe your daily activities, or simply count from 1 to 100. Natural speech works best.'
    },
    {
      question: 'Is my data private?',
      answer: 'Yes, your voice recordings are processed in real-time and deleted immediately after analysis. We never store your audio data.'
    },
    {
      question: 'How accurate is the detection?',
      answer: 'Our model achieves 85-98% accuracy in clinical validation studies. However, this is a screening tool and not a diagnostic device.'
    },
    {
      question: 'Can I use this on mobile?',
      answer: 'Yes, our application works on all modern browsers including mobile devices. For best results, use a device with a good microphone.'
    }
  ];

  const timeline = [
    { year: '2020', event: 'Research began on voice biomarkers for PD detection' },
    { year: '2021', event: 'First ML model achieved 85% accuracy in trials' },
    { year: '2022', event: 'Clinical validation with 1000+ participants' },
    { year: '2023', event: 'Public beta launch with improved 94% accuracy' },
    { year: '2024', event: 'Over 50,000 tests completed worldwide' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
              <FaBrain className="text-blue-400" />
              <span className="text-sm text-blue-300">AI-Powered Medical Research</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              About <span className="gradient-text">NeuroVoice</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Revolutionizing early Parkinson's disease detection through advanced
              voice analysis technology and machine learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="text-blue-400 text-2xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Our <span className="gradient-text">Technology</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Built on years of research and clinical validation
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-8 hover-lift"
              >
                <div className={`w-14 h-14 rounded-2xl bg-${feature.color}-500/20 flex items-center justify-center text-${feature.color}-400 mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Voice Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  Voice <span className="gradient-text">Biomarkers</span>
                </h2>
                <p className="text-gray-400 mb-6">
                  Our AI analyzes multiple voice characteristics that may indicate
                  early Parkinson's disease:
                </p>
                <ul className="space-y-3">
                  {[
                    'Jitter - voice frequency variation',
                    'Shimmer - voice amplitude variation',
                    'Harmonic-to-noise ratio (HNR)',
                    'Fundamental frequency patterns',
                    'Speech rate and pauses',
                    'Voice tremor detection'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 text-gray-300">
                      <FaCheckCircle className="text-green-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl" />
                <div className="relative bg-white/5 rounded-2xl p-8 border border-white/10">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                      <FaBrain className="text-white text-4xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">132+ Features</h3>
                    <p className="text-gray-400 text-sm">
                      Extracted and analyzed in real-time for comprehensive screening
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Our <span className="gradient-text">Journey</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="glass-card p-4">
                    <span className="text-blue-400 font-bold">{item.year}</span>
                    <p className="text-gray-300 text-sm mt-1">{item.event}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-6"
              >
                <h3 className="text-white font-semibold mb-2 flex items-center gap-2">
                  <FaQuestionCircle className="text-blue-400" />
                  {faq.question}
                </h3>
                <p className="text-gray-400 pl-7">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card p-6 border-amber-500/20">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                <FaShieldAlt className="text-amber-400 text-xl" />
              </div>
              <div>
                <h3 className="text-amber-300 font-semibold mb-2">Important Disclaimer</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  This tool is designed for informational and screening purposes only. It is not a
                  diagnostic device and should not be used to diagnose or treat any medical condition.
                  The results provided are not a substitute for professional medical advice, diagnosis,
                  or treatment. Always seek the advice of your physician or qualified health provider
                  with any questions you may have regarding Parkinson's disease or any other medical condition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Take a free voice analysis test and contribute to the advancement
              of Parkinson's disease detection research.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/record"
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white font-semibold shadow-lg shadow-blue-500/25"
              >
                <FaMicrophone />
                <span>Start Voice Test</span>
                <FaArrowRight className="text-sm" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
