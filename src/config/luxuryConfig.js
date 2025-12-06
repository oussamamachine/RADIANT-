// Luxury Brand Design System Configuration
// RADIANTÉ - Where Light Becomes Eternal

export const colors = {
  // Primary Palette
  black: '#0A0A0A',
  charcoal: '#1A1A1A',
  charcoalLight: '#2D2D2D',
  
  // Gold Palette
  gold: '#D4AF37',
  goldLight: '#E8C87C',
  goldDark: '#C8A34C',
  goldPale: 'rgba(212, 175, 55, 0.1)',
  goldMedium: 'rgba(212, 175, 55, 0.3)',
  goldStrong: 'rgba(212, 175, 55, 0.6)',
  
  // Accent Colors
  white: '#FFFFFF',
  platinum: '#E5E4E2',
  shadow: 'rgba(0, 0, 0, 0.5)',
};

export const animations = {
  // Luxury Slow-Motion Timings
  durations: {
    instant: 0.2,
    fast: 0.4,
    normal: 0.8,
    slow: 1.2,
    verySlow: 1.8,
    cinematic: 2.5,
  },
  
  // Easing Functions (Sophisticated curves)
  easing: {
    luxury: [0.43, 0.13, 0.23, 0.96], // Custom luxury ease
    smooth: [0.4, 0.0, 0.2, 1], // Smooth deceleration
    elegance: [0.25, 0.46, 0.45, 0.94], // Elegant entrance
    gentle: [0.25, 0.1, 0.25, 1], // Gentle movement
  },
  
  // Framer Motion Variants
  fadeInUp: {
    initial: { opacity: 0, y: 60 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }
    },
  },
  
  fadeIn: {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 1.5 }
    },
  },
  
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }
    },
  },
  
  goldShine: {
    initial: { x: '-100%' },
    animate: { 
      x: '100%',
      transition: { 
        duration: 1.5, 
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 3
      }
    },
  },
};

export const typography = {
  // Font Families
  heading: "'Playfair Display', serif",
  body: "'Inter', sans-serif",
  
  // Luxury Letter Spacing
  letterSpacing: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.05em',
    wider: '0.1em',
    widest: '0.2em',
    luxury: '0.3em', // Ultra-wide for luxury feel
  },
  
  // Font Sizes (Responsive)
  sizes: {
    xs: 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
    sm: 'clamp(0.875rem, 0.8rem + 0.35vw, 1rem)',
    base: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)',
    lg: 'clamp(1.125rem, 1rem + 0.625vw, 1.5rem)',
    xl: 'clamp(1.25rem, 1.1rem + 0.75vw, 1.875rem)',
    '2xl': 'clamp(1.5rem, 1.3rem + 1vw, 2.25rem)',
    '3xl': 'clamp(1.875rem, 1.5rem + 1.875vw, 3rem)',
    '4xl': 'clamp(2.25rem, 1.8rem + 2.25vw, 3.75rem)',
    '5xl': 'clamp(3rem, 2.4rem + 3vw, 4.5rem)',
    '6xl': 'clamp(3.75rem, 3rem + 3.75vw, 6rem)',
  },
};

export const spacing = {
  // Luxury Spacing Scale
  xs: '0.5rem',    // 8px
  sm: '1rem',      // 16px
  md: '1.5rem',    // 24px
  lg: '2rem',      // 32px
  xl: '3rem',      // 48px
  '2xl': '4rem',   // 64px
  '3xl': '6rem',   // 96px
  '4xl': '8rem',   // 128px
  '5xl': '12rem',  // 192px
  '6xl': '16rem',  // 256px
};

export const effects = {
  // Glass Blur Overlays
  glassBlur: {
    light: 'backdrop-blur(8px)',
    medium: 'backdrop-blur(16px)',
    strong: 'backdrop-blur(24px)',
  },
  
  // Shadows (Soft luxury shadows)
  shadows: {
    subtle: '0 2px 8px rgba(0, 0, 0, 0.1)',
    soft: '0 4px 16px rgba(0, 0, 0, 0.15)',
    medium: '0 8px 24px rgba(0, 0, 0, 0.2)',
    strong: '0 12px 32px rgba(0, 0, 0, 0.3)',
    gold: '0 8px 32px rgba(212, 175, 55, 0.4)',
    goldStrong: '0 12px 48px rgba(212, 175, 55, 0.6)',
  },
  
  // Gold Glow
  goldGlow: {
    subtle: '0 0 10px rgba(212, 175, 55, 0.3)',
    medium: '0 0 20px rgba(212, 175, 55, 0.5)',
    strong: '0 0 40px rgba(212, 175, 55, 0.7)',
  },
};

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
  '4xl': '2560px',
};

// Export default config object
export default {
  colors,
  animations,
  typography,
  spacing,
  effects,
  breakpoints,
};
