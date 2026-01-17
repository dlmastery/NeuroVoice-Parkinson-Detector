import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBrain,
  FaBars,
  FaTimes,
  FaUser,
  FaMicrophone,
  FaInfoCircle,
  FaEnvelope,
  FaChartBar,
  FaChevronDown,
  FaRocket,
  FaShieldAlt,
  FaHeadset,
  FaBookMedical,
  FaFlask,
  FaUserMd,
  FaHistory,
  FaCog,
  FaSignInAlt,
  FaUserPlus,
  FaArrowRight
} from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const dropdownTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (id) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const navItems = [
    {
      id: 'home',
      path: '/',
      label: 'Home',
      icon: <FaBrain />,
    },
    {
      id: 'test',
      path: '/record',
      label: 'Voice Test',
      icon: <FaMicrophone />,
      dropdown: [
        { path: '/record', label: 'New Test', description: 'Start a new voice analysis', icon: <FaMicrophone />, iconColor: 'from-blue-500 to-cyan-500' },
        { path: '/dashboard', label: 'My Results', description: 'View your test history', icon: <FaHistory />, iconColor: 'from-purple-500 to-pink-500' },
        { path: '/dashboard', label: 'Analytics', description: 'Detailed voice metrics', icon: <FaChartBar />, iconColor: 'from-emerald-500 to-green-500' },
      ]
    },
    {
      id: 'learn',
      path: '/about',
      label: 'Learn',
      icon: <FaInfoCircle />,
      dropdown: [
        { path: '/about', label: 'About NeuroVoice', description: 'Our mission and technology', icon: <FaBrain />, iconColor: 'from-indigo-500 to-purple-500' },
        { path: '/about', label: 'How It Works', description: 'The science behind detection', icon: <FaFlask />, iconColor: 'from-cyan-500 to-blue-500' },
        { path: '/about', label: 'Research', description: 'Clinical studies & validation', icon: <FaBookMedical />, iconColor: 'from-amber-500 to-orange-500' },
        { path: '/about', label: 'For Healthcare', description: 'Professional integrations', icon: <FaUserMd />, iconColor: 'from-pink-500 to-rose-500' },
      ]
    },
    {
      id: 'support',
      path: '/contact',
      label: 'Support',
      icon: <FaHeadset />,
      dropdown: [
        { path: '/contact', label: 'Contact Us', description: 'Get in touch with our team', icon: <FaEnvelope />, iconColor: 'from-blue-500 to-indigo-500' },
        { path: '/contact', label: 'Help Center', description: 'FAQs and guides', icon: <FaShieldAlt />, iconColor: 'from-emerald-500 to-teal-500' },
      ]
    },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Premium Navigation Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`nav-premium ${isScrolled ? 'scrolled' : ''}`}
      >
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="nav-logo group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -5 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="nav-logo-icon"
            >
              <FaBrain />
            </motion.div>
            <div className="hidden sm:block">
              <span className="nav-logo-text">
                Neuro<span>Voice</span>
              </span>
              <p className="text-xs text-slate-400 -mt-1 tracking-wide">AI Voice Analysis</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-menu">
            {navItems.map((item) => (
              <div
                key={item.id}
                className="nav-item"
                onMouseEnter={() => item.dropdown && handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <span className="nav-link-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.dropdown && (
                    <FaChevronDown className={`text-xs ml-1 transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180' : ''}`} />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.dropdown && (
                  <AnimatePresence>
                    {activeDropdown === item.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="nav-dropdown"
                        onMouseEnter={() => handleMouseEnter(item.id)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {item.dropdown.map((dropItem, idx) => (
                          <Link
                            key={idx}
                            to={dropItem.path}
                            className="dropdown-item"
                          >
                            <div className={`dropdown-icon bg-gradient-to-br ${dropItem.iconColor}`}>
                              {dropItem.icon}
                            </div>
                            <div className="dropdown-content">
                              <h4>{dropItem.label}</h4>
                              <p>{dropItem.description}</p>
                            </div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="nav-actions hidden lg:flex">
            <Link to="/login" className="nav-btn-outline">
              <FaSignInAlt className="text-sm" />
              <span>Sign In</span>
            </Link>
            <Link to="/signup" className="nav-btn-primary">
              <FaRocket className="text-sm" />
              <span>Get Started</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="nav-mobile-toggle"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="nav-overlay visible"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="nav-mobile open"
            >
              {/* Mobile Header */}
              <div className="nav-mobile-header">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <FaBrain className="text-white text-lg" />
                  </div>
                  <span className="text-lg font-bold text-white">NeuroVoice</span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="nav-mobile-close"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="nav-mobile-menu">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`nav-mobile-link ${isActive(item.path) ? 'active' : ''}`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span>{item.label}</span>
                      {isActive(item.path) && (
                        <FaArrowRight className="ml-auto text-indigo-400 text-sm" />
                      )}
                    </Link>

                    {/* Mobile Sub-items */}
                    {item.dropdown && (
                      <div className="pl-12 mt-1 space-y-1">
                        {item.dropdown.map((subItem, subIdx) => (
                          <Link
                            key={subIdx}
                            to={subItem.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2 px-4 text-sm text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Mobile Auth Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="nav-mobile-actions"
              >
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 text-slate-300 border border-slate-700 rounded-xl hover:bg-slate-800/50 transition-all font-medium"
                >
                  <FaSignInAlt />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl font-semibold shadow-lg shadow-indigo-500/25"
                >
                  <FaRocket />
                  <span>Get Started Free</span>
                </Link>
              </motion.div>

              {/* Mobile Footer */}
              <div className="absolute bottom-8 left-0 right-0 px-8">
                <div className="flex items-center justify-center gap-3 text-slate-500 text-sm">
                  <FaBrain className="text-indigo-500" />
                  <span>NeuroVoice AI © 2024</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
