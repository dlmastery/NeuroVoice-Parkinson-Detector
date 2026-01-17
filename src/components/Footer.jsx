import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaBrain,
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaHeart,
  FaShieldAlt,
  FaUserMd,
  FaMicrophone,
  FaChartLine
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Voice Test', path: '/record', icon: <FaMicrophone /> },
      { label: 'Dashboard', path: '/dashboard', icon: <FaChartLine /> },
      { label: 'How It Works', path: '/about', icon: <FaBrain /> },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Contact', path: '/contact' },
      { label: 'Careers', path: '/careers' },
    ],
    legal: [
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Service', path: '/terms' },
      { label: 'Medical Disclaimer', path: '/disclaimer' },
    ],
  };

  const socialLinks = [
    { icon: <FaTwitter />, href: '#', label: 'Twitter' },
    { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
    { icon: <FaGithub />, href: 'https://github.com/AbderrezzakMrch/Parkinson-s-Disease-Voice-Detector', label: 'GitHub' },
    { icon: <FaEnvelope />, href: 'mailto:contact@neurovoice.ai', label: 'Email' },
  ];

  return (
    <footer className="footer relative mt-auto">
      {/* Top Wave Decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <FaBrain className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Neuro<span className="gradient-text">Voice</span>
                </h2>
                <p className="text-xs text-gray-400">AI-Powered Detection</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Revolutionizing early Parkinson's disease detection through advanced
              voice analysis and machine learning technology. Empowering individuals
              with accessible health insights.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center space-x-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                <FaShieldAlt className="text-green-400 text-sm" />
                <span className="text-xs text-gray-300">HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10">
                <FaUserMd className="text-blue-400 text-sm" />
                <span className="text-xs text-gray-300">Clinically Validated</span>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    {link.icon && <span className="text-blue-400 group-hover:text-blue-300">{link.icon}</span>}
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-white font-semibold mb-1">Stay Updated</h3>
              <p className="text-gray-400 text-sm">Get the latest research and updates on Parkinson's detection.</p>
            </div>
            <form className="flex gap-2 max-w-md w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-shadow"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Copyright */}
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>&copy; {currentYear} NeuroVoice. Made with</span>
              <FaHeart className="text-red-400 text-xs" />
              <span>for better health.</span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-8 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
          <p className="text-amber-200/80 text-xs text-center">
            <strong>Medical Disclaimer:</strong> This application is for informational purposes only and is not a substitute
            for professional medical advice, diagnosis, or treatment. Always consult your physician or qualified health
            provider with any questions about a medical condition.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
