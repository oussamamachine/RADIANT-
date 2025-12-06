import React from 'react';
import { motion } from 'framer-motion';

const LuxuryStory = () => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-black via-luxury-charcoal to-luxury-black" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* 
              ========================================
              TODO: REPLACE WITH YOUR BRAND STORY IMAGE
              ========================================
              Recommended specs:
              - Format: JPG, PNG, or WebP
              - Size: 800x1000px (portrait)
              - Style: Artisan crafting jewelry, luxury workshop, or heritage photo
              - Mood: Authentic, craftsmanship, attention to detail
              - Lighting: Warm, natural, with focus on hands/tools/jewelry
              Example: Jeweler's hands crafting a ring, close-up with tools
            */}
            <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
              {/* Story image */}
              <img 
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200&q=80"
                alt="Master artisan crafting jewelry"
                className="w-full h-full object-cover"
              />

              {/* Decorative border */}
              <div className="absolute inset-0 border-2 border-luxury-gold/30" />
              
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-luxury-gold" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-luxury-gold" />
            </div>

            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-luxury-gold p-6 shadow-gold-lg"
            >
              <p className="text-4xl font-serif font-bold text-luxury-black">50+</p>
              <p className="text-luxury-black text-sm tracking-wider uppercase">Years Legacy</p>
            </motion.div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Section label */}
            <div className="inline-block">
              <p className="text-luxury-gold text-sm tracking-[0.3em] uppercase mb-2">
                Our Heritage
              </p>
              <div className="w-16 h-1 bg-luxury-gold" />
            </div>

            {/* Main heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight">
              <span className="text-white">Crafting </span>
              <span className="text-gradient-gold">Timeless</span>
              <br />
              <span className="text-white">Masterpieces</span>
            </h2>

            {/* Story paragraphs */}
            {/* TODO: Replace with your actual brand story */}
            <div className="space-y-4 text-gray-300 font-light leading-relaxed">
              <p className="text-lg">
                For over five decades, we have dedicated ourselves to the art of creating 
                extraordinary jewelry that transcends generations. Each piece begins as a 
                vision, meticulously brought to life by our master artisans.
              </p>
              <p>
                Our commitment to perfection is unwavering. We source only the finest 
                diamonds and precious metals, ensuring every creation meets our exacting 
                standards of brilliance and beauty. This is not just jewelry—it is a 
                legacy, a testament to moments that matter most.
              </p>
              <p>
                From our atelier to your collection, every piece carries the essence of 
                sophistication, the weight of history, and the promise of tomorrow.
              </p>
            </div>

            {/* Key features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border-2 border-luxury-gold">
                  <span className="text-2xl">💎</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Exceptional Quality</h4>
                  <p className="text-gray-400 text-sm font-light">
                    Certified diamonds and precious metals
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border-2 border-luxury-gold">
                  <span className="text-2xl">👑</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Master Craftsmanship</h4>
                  <p className="text-gray-400 text-sm font-light">
                    Handcrafted by skilled artisans
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border-2 border-luxury-gold">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Timeless Design</h4>
                  <p className="text-gray-400 text-sm font-light">
                    Classic elegance meets modern artistry
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border-2 border-luxury-gold">
                  <span className="text-2xl">🎁</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Lifetime Guarantee</h4>
                  <p className="text-gray-400 text-sm font-light">
                    Investment in eternal beauty
                  </p>
                </div>
              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="pt-8"
            >
              <button className="group px-8 py-4 bg-transparent border-2 border-luxury-gold text-luxury-gold font-semibold tracking-wider uppercase text-sm hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 flex items-center gap-3">
                <span>Discover Our Story</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LuxuryStory;
