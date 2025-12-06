import React, { useState } from 'react';
import { motion } from 'framer-motion';
import heroVideo from '../assets/video/hero_video.mp4';

const CinematicHero = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-luxury-black">
      {/* 
        ========================================
        TODO: ADD YOUR HERO VIDEO BACKGROUND
        ========================================
        Required Specifications:
        - Format: MP4 (H.264 codec for compatibility)
        - Resolution: 3840x2160px (4K) or minimum 1920x1080px (Full HD)
        - Aspect Ratio: 16:9 (landscape) with 9:16 (portrait) version for mobile
        - Duration: 10-30 seconds loop
        - File Size: Compressed to under 10MB (use Handbrake or similar)
        - Style: Dark velvet texture with subtle diamond glitter/sparkle
        - Mood: Cinematic, slow-motion, elegant, dark luxury
        - Lighting: Low-key lighting with highlights on textures
        
        Recommended Content:
        - Option 1: Dark velvet fabric with light slowly moving across
        - Option 2: Diamond particles floating in dark space
        - Option 3: Gold dust/glitter falling in slow motion on black
        - Option 4: Abstract dark luxury textures with light refractions
        
        File Names:
        - Desktop: hero-video-desktop.mp4
        - Mobile: hero-video-mobile.mp4 (optional portrait version)
        
        Place files in: public/videos/
        
        Alternative: Use a high-quality 4K image (hero-background-4k.jpg)
      */}
      
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          onEnded={(e) => e.target.play()}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ willChange: 'auto', transform: 'translateZ(0)' }}
        >
        {/* Desktop video (landscape) */}
          <source
            src={heroVideo}
            type="video/mp4"
          />
          {/* Fallback */}
          Your browser does not support the video tag.
        </video>

        {/* Fallback background image */}
        {!videoLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-luxury-charcoal via-luxury-black to-luxury-charcoal" />
        )}

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/40 to-luxury-black/80 z-10" />
        
        {/* Vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(10,10,10,0.8)_100%)] z-10" />
      </div>

      {/* Main Content - Brand Identity */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        {/* Top spacing to account for 3D diamond */}
        <div className="absolute top-0 left-0 right-0 h-1/4" />

        {/* Brand Name - Above Diamond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute top-[15%] left-0 right-0 text-center"
        >
          <h1 
            className="font-serif font-bold text-white mb-2"
            style={{
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              letterSpacing: '0.2em',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(212, 175, 55, 0.2)',
            }}
          >
            {/* TODO: Replace with your brand name */}
            RADIANTÉ
          </h1>
        </motion.div>

        {/* Tagline - Below Diamond */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="absolute bottom-[20%] left-0 right-0 text-center"
        >
          <p 
            className="text-luxury-gold font-light mb-8"
            style={{
              fontSize: 'clamp(0.875rem, 2vw, 1.5rem)',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* TODO: Replace with your brand tagline */}
            Where Light Becomes Eternal
          </p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.2 }}
            className="w-32 h-px bg-luxury-gold mx-auto mb-8"
          />

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4"
          >
            <button className="group relative px-10 py-4 bg-transparent border-2 border-luxury-gold text-luxury-gold font-semibold tracking-[0.2em] uppercase text-sm overflow-hidden transition-all duration-500 hover:text-luxury-black">
              <span className="relative z-10">Explore Masterpieces</span>
              <div className="absolute inset-0 bg-luxury-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </button>
            
            <button className="group px-10 py-4 bg-luxury-gold/10 backdrop-blur-md border-2 border-luxury-gold/30 text-white font-semibold tracking-[0.2em] uppercase text-sm transition-all duration-500 hover:bg-luxury-gold/20 hover:border-luxury-gold">
              Book Consultation
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-3"
          >
            <p className="text-luxury-gold text-xs tracking-[0.3em] uppercase font-light">
              Scroll to Discover
            </p>
            <div className="w-6 h-10 border-2 border-luxury-gold/50 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 bg-luxury-gold rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-luxury-black to-transparent z-20" />
    </section>
  );
};

// Diamond loader fallback
const DiamondLoader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      className="w-20 h-20 border-4 border-luxury-gold/20 border-t-luxury-gold rounded-full"
    />
  </div>
);

// Error boundary for 3D component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log('3D Diamond Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-7xl animate-pulse">💎</div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default CinematicHero;
