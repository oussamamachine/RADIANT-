import React, { useEffect, useState } from 'react';
import CinematicHero from './components/CinematicHero';
import MasterpiecesCollection from './components/MasterpiecesCollection';
import Collections from './components/Collections';
import LuxuryStory from './components/LuxuryStory';
import Carousel from './components/Carousel';
import Testimonials from './components/Testimonials';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Loading screen (Cinematic)
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-luxury-black flex items-center justify-center z-50">
        <div className="text-center">
          {/* Logo animation */}
          <div className="mb-8">
            <h1 
              className="font-serif font-bold text-gradient-gold mb-3"
              style={{ 
                fontSize: 'clamp(3rem, 6vw, 5rem)',
                letterSpacing: '0.2em',
                textShadow: '0 0 40px rgba(212, 175, 55, 0.3)'
              }}
            >
              RADIANTÉ
            </h1>
            <p className="text-luxury-gold text-sm tracking-[0.3em] uppercase font-light">
              Where Light Becomes Eternal
            </p>
          </div>
          
          {/* Elegant loading animation */}
          <div className="relative w-64 h-1 bg-luxury-charcoal mx-auto overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-transparent via-luxury-gold to-transparent animate-shimmer"
              style={{ 
                animation: 'shimmer 2s ease-in-out infinite',
                backgroundSize: '200% 100%'
              }}
            />
          </div>
        </div>
        
        <style>{`
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/80 backdrop-blur-lg border-b border-luxury-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gradient-gold cursor-pointer tracking-wide">
                RADIANTÉ
              </h1>
              <p className="text-luxury-gold text-xs tracking-[0.25em] -mt-1 font-light">
                Where Light Becomes Eternal
              </p>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#collections" className="text-white hover:text-luxury-gold transition-colors duration-300 text-sm font-light tracking-wider uppercase">
                Collections
              </a>
              <a href="#story" className="text-white hover:text-luxury-gold transition-colors duration-300 text-sm font-light tracking-wider uppercase">
                Our Story
              </a>
              <a href="#masterpieces" className="text-white hover:text-luxury-gold transition-colors duration-300 text-sm font-light tracking-wider uppercase">
                Bespoke
              </a>
              <a href="#contact" className="text-white hover:text-luxury-gold transition-colors duration-300 text-sm font-light tracking-wider uppercase">
                Contact
              </a>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <button className="text-white hover:text-luxury-gold transition-colors duration-300">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              
              {/* Wishlist */}
              <button className="text-white hover:text-luxury-gold transition-colors duration-300 relative">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-luxury-gold rounded-full text-luxury-black text-xs flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Cart */}
              <button className="text-white hover:text-luxury-gold transition-colors duration-300 relative">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-luxury-gold rounded-full text-luxury-black text-xs flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Mobile menu button */}
              <button className="md:hidden text-white hover:text-luxury-gold transition-colors duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <CinematicHero />
        <section id="masterpieces">
          <MasterpiecesCollection />
        </section>
        <section id="collections">
          <Collections />
        </section>
        <section id="story">
          <LuxuryStory />
        </section>
        <Carousel />
        <Testimonials />
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-luxury-gold text-luxury-black flex items-center justify-center shadow-gold-lg hover:bg-luxury-gold-light transition-all duration-300 z-40 group"
        aria-label="Back to top"
      >
        <svg
          className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}

export default App;
