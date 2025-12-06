import React, { useEffect, useRef, useState } from 'react';

class Particle {
  constructor(canvas, x, y) {
    this.canvas = canvas;
    this.x = x || Math.random() * canvas.width;
    this.y = y || Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.baseX = this.x;
    this.baseY = this.y;
    this.density = Math.random() * 40 + 10;
    this.opacity = Math.random() * 0.5 + 0.3;
    this.speedX = Math.random() * 0.5 - 0.25;
    this.speedY = Math.random() * 0.5 - 0.25;
    this.twinkleSpeed = Math.random() * 0.02 + 0.01;
    this.twinklePhase = Math.random() * Math.PI * 2;
  }

  update(mouse) {
    // Twinkle effect
    this.twinklePhase += this.twinkleSpeed;
    const twinkle = Math.sin(this.twinklePhase) * 0.3 + 0.7;
    this.currentOpacity = this.opacity * twinkle;

    // Mouse interaction - particles repel from cursor
    if (mouse.x !== null && mouse.y !== null) {
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const forceDirectionX = dx / distance;
      const forceDirectionY = dy / distance;
      const maxDistance = mouse.radius;
      const force = (maxDistance - distance) / maxDistance;

      if (distance < mouse.radius) {
        const directionX = forceDirectionX * force * this.density * 0.6;
        const directionY = forceDirectionY * force * this.density * 0.6;
        this.x -= directionX;
        this.y -= directionY;
      }
    }

    // Return to base position smoothly
    const dx = this.baseX - this.x;
    const dy = this.baseY - this.y;
    this.x += dx * 0.05;
    this.y += dy * 0.05;

    // Gentle drift
    this.baseX += this.speedX;
    this.baseY += this.speedY;

    // Wrap around edges
    if (this.baseX < 0) this.baseX = this.canvas.width;
    if (this.baseX > this.canvas.width) this.baseX = 0;
    if (this.baseY < 0) this.baseY = this.canvas.height;
    if (this.baseY > this.canvas.height) this.baseY = 0;
  }

  draw(ctx) {
    // Gold sparkle with glow
    const gradient = ctx.createRadialGradient(
      this.x,
      this.y,
      0,
      this.x,
      this.y,
      this.size * 3
    );
    gradient.addColorStop(0, `rgba(232, 200, 124, ${this.currentOpacity})`);
    gradient.addColorStop(0.5, `rgba(212, 175, 55, ${this.currentOpacity * 0.5})`);
    gradient.addColorStop(1, 'rgba(212, 175, 55, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
    ctx.fill();

    // Core sparkle
    ctx.fillStyle = `rgba(255, 255, 255, ${this.currentOpacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

const GoldParticles = ({ density = 80, interactive = true }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null, radius: 150 });
  const animationRef = useRef(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    
    // Set canvas size with device pixel ratio optimization
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Limit to 2x for performance
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      
      // Reinitialize particles on resize
      if (!isInitialized) {
        particlesRef.current = [];
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 30000) * density;
        for (let i = 0; i < particleCount; i++) {
          particlesRef.current.push(new Particle(canvas));
        }
        setIsInitialized(true);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse move handler
    const handleMouseMove = (e) => {
      if (interactive) {
        mouseRef.current.x = e.clientX;
        mouseRef.current.y = e.clientY;
      }
    };

    // Mouse leave handler
    const handleMouseLeave = () => {
      mouseRef.current.x = null;
      mouseRef.current.y = null;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((particle) => {
        particle.update(mouseRef.current);
        particle.draw(ctx);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [density, interactive, isInitialized]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ 
        mixBlendMode: 'screen',
        opacity: 0.6
      }}
    />
  );
};

export default GoldParticles;
