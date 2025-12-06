import React from 'react';
import { motion } from 'framer-motion';

const Collections = () => {
  const collections = [
    {
      id: 1,
      title: 'Diamond Rings',
      subtitle: 'Eternal Promises',
      description: 'Exquisite solitaires and brilliant cuts',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
    },
    {
      id: 2,
      title: 'Luxury Necklaces',
      subtitle: 'Statement Pieces',
      description: 'Handcrafted elegance for every occasion',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
    },
    {
      id: 3,
      title: 'Designer Bracelets',
      subtitle: 'Wrist Artistry',
      description: 'From delicate chains to bold cuffs',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
    },
    {
      id: 4,
      title: 'Precious Earrings',
      subtitle: 'Graceful Accents',
      description: 'Timeless designs that frame your beauty',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    },
    {
      id: 5,
      title: 'Heritage Collection',
      subtitle: 'Vintage Treasures',
      description: 'Rare pieces with stories to tell',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    },
    {
      id: 6,
      title: 'Bespoke Creations',
      subtitle: 'Your Vision',
      description: 'Custom designed exclusively for you',
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            Our <span className="text-gradient-gold">Collections</span>
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            {/* TODO: Replace with your collections description */}
            Curated masterpieces that define luxury and sophistication
          </p>
        </motion.div>

        {/* Collections grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {collections.map((collection) => (
            <motion.div
              key={collection.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden bg-luxury-charcoal cursor-pointer"
            >
              {/* Collection image container */}
              <div className="relative h-80 md:h-96 overflow-hidden">
                {/* 
                  ========================================
                  TODO: REPLACE WITH YOUR COLLECTION IMAGES
                  ========================================
                  Recommended specs for each collection:
                  - Format: JPG, PNG, or WebP
                  - Size: 600x800px (portrait orientation)
                  - Style: High-quality product photography on dark/neutral background
                  - Lighting: Professional studio lighting with subtle reflections
                  Example images needed:
                  1. Diamond ring close-up on black velvet
                  2. Luxury necklace on mannequin neck
                  3. Designer bracelet with gold finish
                  4. Elegant earrings hanging display
                  5. Vintage jewelry collection flat lay
                  6. Custom design sketch/3D render
                */}
                {collection.image ? (
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  // Placeholder with gradient
                  <div className="w-full h-full bg-gradient-to-br from-luxury-charcoal via-luxury-charcoal-light to-luxury-charcoal flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 border-4 border-luxury-gold rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-3xl">💎</span>
                      </div>
                      <p className="text-luxury-gold text-sm font-light">Image Placeholder</p>
                    </div>
                  </div>
                )}
                
                {/* Hover overlay with gold gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-luxury-gold/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>

              {/* Collection info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500">
                <p className="text-luxury-gold text-xs tracking-[0.2em] uppercase mb-2 font-light">
                  {collection.subtitle}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white mb-2">
                  {collection.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {collection.description}
                </p>
                
                {/* Explore button */}
                <div className="flex items-center gap-2 text-luxury-gold opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-sm font-semibold tracking-wider uppercase">Explore</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>

              {/* Border glow effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-luxury-gold/30 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Collections;
