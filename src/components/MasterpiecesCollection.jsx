import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MasterpiecesCollection = () => {
  const masterpieces = [
    {
      id: 1,
      name: 'Éternité Solitaire',
      collection: 'Diamond Rings',
      price: 45000,
      carat: '3.2ct',
      metal: 'Platinum 950',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=90',
      isFeatured: true,
      isNew: true,
    },
    {
      id: 2,
      name: 'Lumière Cascade',
      collection: 'Diamond Necklaces',
      price: 125000,
      carat: '18.5ct total',
      metal: '18K White Gold',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=90',
      isFeatured: true,
    },
    {
      id: 3,
      name: 'Éclat Royal',
      collection: 'Bracelets',
      price: 78000,
      carat: '12.8ct',
      metal: 'Platinum & 18K Gold',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=90',
      isFeatured: true,
      isLimited: true,
    },
    {
      id: 4,
      name: 'Céleste',
      collection: 'Earrings',
      price: 38000,
      carat: '6.4ct',
      metal: 'Platinum 950',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&q=90',
      isFeatured: true,
    },
  ];

  return (
    <section className="relative py-24 md:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 bg-luxury-black overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-luxury-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-20 left-0 w-[600px] h-[600px] bg-luxury-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-[1800px] mx-auto">
        {/* Section Header */}
        <SectionHeader />

        {/* Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-16 lg:mt-24">
          {masterpieces.map((masterpiece, index) => (
            <MasterpieceCard key={masterpiece.id} masterpiece={masterpiece} index={index} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-16 lg:mt-24">
          <button className="group relative px-12 py-5 bg-transparent border-2 border-luxury-gold text-luxury-gold font-semibold tracking-[0.2em] uppercase text-sm overflow-hidden transition-all duration-300 hover:text-luxury-black">
            <span className="relative z-10 flex items-center gap-3">
              View Complete Collection
              <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-luxury-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Section Header Component
const SectionHeader = () => {
  return (
    <div className="text-center">
      <p className="text-luxury-gold text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-light">
        Our Finest Creations
      </p>

      <h2 
        className="font-serif font-bold text-white mb-6"
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          letterSpacing: '0.05em',
          lineHeight: 1.2,
        }}
      >
        <span className="block">Masterpieces</span>
        <span className="block text-luxury-gold">Collection</span>
      </h2>

      <div className="w-32 h-px bg-luxury-gold mx-auto mb-6" />

      <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto font-light leading-relaxed">
        Extraordinary pieces crafted for those who seek perfection. 
        Each masterpiece represents the pinnacle of our artistry.
      </p>
    </div>
  );
};

// Masterpiece Card Component
const MasterpieceCard = ({ masterpiece, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-luxury-charcoal overflow-hidden cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        {/* 
          ========================================
          TODO: ADD YOUR 4K JEWELRY IMAGES
          ========================================
          Required Specifications:
          - Resolution: 2400x3000px or higher (4K quality)
          - Aspect Ratio: 4:5 (portrait)
          - Format: JPG, PNG, or WebP
          - File Size: Optimized to under 500KB per image
          - Background: Pure black (#000000) or dark neutral
          - Lighting: Professional studio lighting with:
            * Key light from 45° angle
            * Fill light to reduce harsh shadows
            * Rim light for edge definition
            * Sparkle highlights on diamonds
          - Style: Clean product photography, centered composition
          - Details: Show intricate details, reflections, and sparkle
          
          Recommended Content:
          1. Ring: Top-down view showing diamond and band details
          2. Necklace: Draped on elegant mannequin or flat lay
          3. Bracelet: Coiled or on wrist form showing clasp detail
          4. Earrings: Hanging display with both earrings visible
          
          File Names Pattern:
          - masterpiece-eternite-solitaire-4k.jpg
          - masterpiece-lumiere-cascade-4k.jpg
          - masterpiece-eclat-royal-4k.jpg
          - masterpiece-celeste-4k.jpg
          
          Place files in: public/images/masterpieces/
        */}
        
        {masterpiece.image ? (
          <img
            src={masterpiece.image}
            alt={masterpiece.name}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
            loading="eager"
          />
        ) : (
          // Elegant placeholder
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-luxury-charcoal via-luxury-charcoal-light to-luxury-charcoal border border-luxury-gold/10">
            <div className="text-center p-8">
              <div className="text-7xl mb-4 opacity-20">💎</div>
              <p className="text-luxury-gold text-sm tracking-wider">{masterpiece.name}</p>
              <p className="text-gray-600 text-xs mt-2">4K Image Placeholder</p>
            </div>
          </div>
        )}

        {/* Gold sweep effect on hover */}
        <motion.div
          initial={{ x: '-100%' }}
          animate={isHovered ? { x: '100%' } : { x: '-100%' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-luxury-gold/20 to-transparent"
          style={{ pointerEvents: 'none' }}
        />

        {/* Dark overlay with gold gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-700" />

        {/* Gold glow overlay on hover */}
        <div className="absolute inset-0 bg-luxury-gold/0 group-hover:bg-luxury-gold/10 transition-all duration-700" />

        {/* Badges */}
        <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
          {masterpiece.isNew && (
            <span className="px-4 py-2 bg-luxury-gold text-luxury-black text-xs font-semibold tracking-[0.2em] uppercase">
              New
            </span>
          )}
          {masterpiece.isFeatured && (
            <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-luxury-black text-xs font-semibold tracking-[0.2em] uppercase">
              Featured
            </span>
          )}
          {masterpiece.isLimited && (
            <span className="px-4 py-2 bg-luxury-charcoal/90 backdrop-blur-sm border border-luxury-gold text-luxury-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Limited
            </span>
          )}
        </div>

        {/* Quick view button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center z-20"
        >
          <button className="px-8 py-4 bg-luxury-gold/90 backdrop-blur-sm text-luxury-black font-semibold text-sm tracking-[0.2em] uppercase hover:bg-luxury-gold transition-all duration-300 shadow-xl">
            View Details
          </button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-8 lg:p-10 bg-luxury-charcoal group-hover:bg-luxury-charcoal-light transition-colors duration-700">
        {/* Collection tag */}
        <p className="text-luxury-gold text-xs tracking-[0.25em] uppercase mb-3 font-light">
          {masterpiece.collection}
        </p>

        {/* Product name */}
        <h3 className="text-2xl lg:text-3xl font-serif font-semibold text-white mb-4 group-hover:text-luxury-gold-light transition-colors duration-500">
          {masterpiece.name}
        </h3>

        {/* Specifications */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <span className="text-luxury-gold">◆</span>
            <span>{masterpiece.carat}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-luxury-gold">◆</span>
            <span>{masterpiece.metal}</span>
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-6 border-t border-luxury-gold/20">
          <div>
            <p className="text-luxury-gold text-3xl font-serif font-bold">
              ${masterpiece.price.toLocaleString()}
            </p>
          </div>
          
          <button className="px-6 py-3 border-2 border-luxury-gold text-luxury-gold text-xs font-semibold tracking-[0.2em] uppercase hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300">
            Inquire
          </button>
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </div>
  );
};

export default MasterpiecesCollection;
