import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ParticleBackground from './ParticleBackground';

const Layout = ({ children, showFooter = true, showNavbar = true }) => {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Animated Background */}
      <ParticleBackground />

      {/* Navbar */}
      {showNavbar && <Navbar />}

      {/* Main Content */}
      <main className="flex-1 pt-16 md:pt-20">
        {children}
      </main>

      {/* Footer */}
      {showFooter && <Footer />}
    </div>
  );
};

export default Layout;
