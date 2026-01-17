import React from 'react';

const ParticleBackground = () => {
  return (
    <>
      {/* Animated Gradient Background */}
      <div className="animated-bg" />

      {/* Floating Particles */}
      <div className="particles">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Neural Network SVG Decoration */}
      <svg
        className="fixed top-1/2 left-0 -translate-y-1/2 w-96 h-96 opacity-5 pointer-events-none"
        viewBox="0 0 400 400"
      >
        <defs>
          <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {/* Neural Network Nodes */}
        <circle cx="50" cy="100" r="8" fill="url(#neural-gradient)" />
        <circle cx="50" cy="200" r="8" fill="url(#neural-gradient)" />
        <circle cx="50" cy="300" r="8" fill="url(#neural-gradient)" />
        <circle cx="150" cy="80" r="10" fill="url(#neural-gradient)" />
        <circle cx="150" cy="160" r="10" fill="url(#neural-gradient)" />
        <circle cx="150" cy="240" r="10" fill="url(#neural-gradient)" />
        <circle cx="150" cy="320" r="10" fill="url(#neural-gradient)" />
        <circle cx="250" cy="120" r="10" fill="url(#neural-gradient)" />
        <circle cx="250" cy="200" r="10" fill="url(#neural-gradient)" />
        <circle cx="250" cy="280" r="10" fill="url(#neural-gradient)" />
        <circle cx="350" cy="150" r="8" fill="url(#neural-gradient)" />
        <circle cx="350" cy="250" r="8" fill="url(#neural-gradient)" />
        {/* Connections */}
        <g stroke="url(#neural-gradient)" strokeWidth="1" opacity="0.5">
          <line x1="50" y1="100" x2="150" y2="80" />
          <line x1="50" y1="100" x2="150" y2="160" />
          <line x1="50" y1="200" x2="150" y2="160" />
          <line x1="50" y1="200" x2="150" y2="240" />
          <line x1="50" y1="300" x2="150" y2="240" />
          <line x1="50" y1="300" x2="150" y2="320" />
          <line x1="150" y1="80" x2="250" y2="120" />
          <line x1="150" y1="160" x2="250" y2="120" />
          <line x1="150" y1="160" x2="250" y2="200" />
          <line x1="150" y1="240" x2="250" y2="200" />
          <line x1="150" y1="240" x2="250" y2="280" />
          <line x1="150" y1="320" x2="250" y2="280" />
          <line x1="250" y1="120" x2="350" y2="150" />
          <line x1="250" y1="200" x2="350" y2="150" />
          <line x1="250" y1="200" x2="350" y2="250" />
          <line x1="250" y1="280" x2="350" y2="250" />
        </g>
      </svg>

      {/* DNA Helix on right side */}
      <svg
        className="fixed top-1/2 right-0 -translate-y-1/2 w-32 h-96 opacity-5 pointer-events-none"
        viewBox="0 0 100 400"
      >
        <defs>
          <linearGradient id="dna-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {/* DNA Double Helix */}
        <path
          d="M20,0 Q80,50 20,100 Q-40,150 20,200 Q80,250 20,300 Q-40,350 20,400"
          stroke="url(#dna-gradient)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M80,0 Q20,50 80,100 Q140,150 80,200 Q20,250 80,300 Q140,350 80,400"
          stroke="url(#dna-gradient)"
          strokeWidth="2"
          fill="none"
        />
        {/* Connecting lines */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line
            key={i}
            x1="30"
            y1={50 + i * 50}
            x2="70"
            y2={50 + i * 50}
            stroke="url(#dna-gradient)"
            strokeWidth="1.5"
            opacity="0.6"
          />
        ))}
      </svg>
    </>
  );
};

export default ParticleBackground;
