import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaChartLine,
  FaMicrophone,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaClock,
  FaArrowRight,
  FaDownload,
  FaTrash,
  FaEye,
  FaBrain,
  FaHeartbeat,
  FaUserCircle,
  FaPlus
} from 'react-icons/fa';
import Layout from '../components/Layout';

const Dashboard = () => {
  // Mock data - in a real app, this would come from an API
  const [testHistory] = useState([
    {
      id: 1,
      date: '2024-01-15',
      time: '10:30 AM',
      result: 'Healthy',
      confidence: 0.92,
      duration: 45
    },
    {
      id: 2,
      date: '2024-01-10',
      time: '2:15 PM',
      result: 'Healthy',
      confidence: 0.88,
      duration: 32
    },
    {
      id: 3,
      date: '2024-01-05',
      time: '9:00 AM',
      result: 'Parkinson',
      confidence: 0.65,
      duration: 28
    },
    {
      id: 4,
      date: '2023-12-28',
      time: '11:45 AM',
      result: 'Healthy',
      confidence: 0.95,
      duration: 52
    },
  ]);

  const stats = {
    totalTests: 12,
    healthyResults: 10,
    avgConfidence: 0.87,
    lastTest: '2 days ago'
  };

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
    <Layout>
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between mb-12"
          >
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Your <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-gray-400">Track your voice analysis history and health insights</p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-4 md:mt-0">
              <Link
                to="/record"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold shadow-lg shadow-blue-500/25"
              >
                <FaPlus />
                <span>New Test</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          >
            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <FaChartLine className="text-blue-400 text-xl" />
                </div>
                <span className="text-2xl font-bold text-white">{stats.totalTests}</span>
              </div>
              <p className="text-gray-400 text-sm">Total Tests</p>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <FaCheckCircle className="text-green-400 text-xl" />
                </div>
                <span className="text-2xl font-bold text-green-400">{stats.healthyResults}</span>
              </div>
              <p className="text-gray-400 text-sm">Healthy Results</p>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <FaHeartbeat className="text-purple-400 text-xl" />
                </div>
                <span className="text-2xl font-bold text-white">{(stats.avgConfidence * 100).toFixed(0)}%</span>
              </div>
              <p className="text-gray-400 text-sm">Avg. Confidence</p>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <FaClock className="text-amber-400 text-xl" />
                </div>
                <span className="text-lg font-bold text-white">{stats.lastTest}</span>
              </div>
              <p className="text-gray-400 text-sm">Last Test</p>
            </motion.div>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Test History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="glass-card overflow-hidden">
                <div className="p-6 border-b border-white/10">
                  <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-400" />
                    Test History
                  </h2>
                </div>

                <div className="divide-y divide-white/5">
                  {testHistory.map((test, index) => (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            test.result === 'Healthy'
                              ? 'bg-green-500/20'
                              : 'bg-amber-500/20'
                          }`}>
                            {test.result === 'Healthy' ? (
                              <FaCheckCircle className="text-green-400" />
                            ) : (
                              <FaExclamationTriangle className="text-amber-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className={`font-medium ${
                                test.result === 'Healthy' ? 'text-green-400' : 'text-amber-400'
                              }`}>
                                {test.result}
                              </span>
                              <span className="text-gray-500 text-sm">
                                • {(test.confidence * 100).toFixed(0)}% confidence
                              </span>
                            </div>
                            <p className="text-gray-500 text-sm">
                              {test.date} at {test.time} • {test.duration}s recording
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                            <FaEye />
                          </button>
                          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                            <FaDownload />
                          </button>
                          <button className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-gray-400 hover:text-red-400">
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-4 border-t border-white/10">
                  <button className="w-full py-2 text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center justify-center gap-2">
                    View All History
                    <FaArrowRight className="text-xs" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Quick Actions */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link
                    to="/record"
                    className="flex items-center space-x-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <FaMicrophone className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">New Voice Test</p>
                      <p className="text-gray-500 text-xs">Record and analyze</p>
                    </div>
                  </Link>

                  <Link
                    to="/about"
                    className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <FaBrain className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Learn About PD</p>
                      <p className="text-gray-500 text-xs">Science & research</p>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Health Tip */}
              <div className="glass-card p-6 border-green-500/20">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <FaHeartbeat className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Health Tip</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Regular voice monitoring can help track subtle changes over time.
                      Consider testing weekly for the most comprehensive data.
                    </p>
                  </div>
                </div>
              </div>

              {/* Profile Card */}
              <div className="glass-card p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <FaUserCircle className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Guest User</h4>
                    <p className="text-gray-500 text-sm">Free Plan</p>
                  </div>
                </div>
                <Link
                  to="/signup"
                  className="block w-full py-2.5 text-center bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-medium text-sm"
                >
                  Create Account to Save History
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
