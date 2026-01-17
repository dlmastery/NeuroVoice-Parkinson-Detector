import React from 'react';
import { motion } from 'framer-motion';
import { FaBrain } from 'react-icons/fa';

// Full page loading spinner
export const PageLoader = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        {/* Animated brain icon */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6"
        >
          <FaBrain className="text-white text-3xl" />
        </motion.div>

        {/* Neural network animation */}
        <div className="flex justify-center gap-2 mb-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [-5, 5, -5],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut'
              }}
              className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
            />
          ))}
        </div>

        <p className="text-gray-400">{message}</p>
      </motion.div>
    </div>
  );
};

// Inline spinner
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  return (
    <div className={`${sizes[size]} ${className}`}>
      <svg className="animate-spin" viewBox="0 0 24 24" fill="none">
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
};

// Button loading state
export const ButtonLoader = ({ text = 'Loading...' }) => {
  return (
    <span className="flex items-center justify-center gap-2">
      <Spinner size="sm" />
      <span>{text}</span>
    </span>
  );
};

// Skeleton loader for content
export const Skeleton = ({ className = '', variant = 'text' }) => {
  const variants = {
    text: 'h-4 rounded',
    title: 'h-8 rounded w-3/4',
    avatar: 'w-12 h-12 rounded-full',
    card: 'h-32 rounded-xl',
    image: 'h-48 rounded-xl'
  };

  return (
    <motion.div
      animate={{ opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={`bg-white/10 ${variants[variant]} ${className}`}
    />
  );
};

// Content loader with multiple skeletons
export const ContentLoader = ({ lines = 3 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={i === lines - 1 ? 'w-2/3' : 'w-full'}
        />
      ))}
    </div>
  );
};

// Card skeleton
export const CardSkeleton = () => {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton variant="avatar" />
        <div className="flex-1 space-y-2">
          <Skeleton className="w-1/2" />
          <Skeleton className="w-1/3" />
        </div>
      </div>
      <Skeleton variant="card" />
      <ContentLoader lines={2} />
    </div>
  );
};

// Progress loader
export const ProgressLoader = ({ progress = 0, label = '' }) => {
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">{label}</span>
          <span className="text-sm text-gray-400">{Math.round(progress)}%</span>
        </div>
      )}
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
        />
      </div>
    </div>
  );
};

// Analyzing animation (for voice analysis)
export const AnalyzingLoader = ({ message = 'Analyzing your voice...' }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-12"
    >
      {/* Waveform animation */}
      <div className="flex items-center justify-center gap-1 h-16 mb-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              height: [16, 48, 24, 40, 16],
              opacity: [0.5, 1, 0.7, 0.9, 0.5]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut'
            }}
            className="w-1.5 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
          />
        ))}
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">{message}</h3>
      <p className="text-gray-400 text-sm">
        Please wait while our AI processes your recording
      </p>

      {/* Processing steps */}
      <div className="mt-8 flex justify-center gap-8 text-sm">
        {['Extracting', 'Processing', 'Analyzing'].map((step, i) => (
          <motion.div
            key={step}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5
            }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-gray-400">{step}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PageLoader;
