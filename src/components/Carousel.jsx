import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const featuredProducts = [
    {
      id: 1,
      name: 'Eternal Solitaire',
      category: 'Diamond Rings',
      description: 'A timeless 2-carat brilliant cut diamond set in platinum, symbolizing eternal love.',
      price: 12500,
      rating: 5,
      reviews: 127,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=90',
      isNew: true,
      isBestseller: true,
    },
    {
      id: 2,
      name: 'Heritage Necklace',
      category: 'Luxury Necklaces',
      description: 'Exquisite 18k gold necklace adorned with rare emeralds and diamonds.',
      price: 8900,
      originalPrice: 10500,
      rating: 5,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=1200&q=90',
      isBestseller: true,
    },
    {
      id: 3,
      name: 'Royal Bracelet',
      category: 'Designer Bracelets',
      description: 'Hand-woven platinum bracelet with cascading diamonds, fit for royalty.',
      price: 15200,
      rating: 5,
      reviews: 64,
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1200&q=90',
      isLimited: true,
    },
    {
      id: 4,
      name: 'Celestial Earrings',
      category: 'Precious Earrings',
      description: 'Star-inspired design featuring white gold and brilliant-cut diamonds.',
      price: 4750,
      rating: 5,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=1200&q=90',
      isNew: true,
    },
  ];

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = featuredProducts.length - 1;
      if (nextIndex >= featuredProducts.length) nextIndex = 0;
      return nextIndex;
    });
  };

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-luxury-black via-luxury-charcoal/30 to-luxury-black">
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
            Featured <span className="text-gradient-gold">Masterpieces</span>
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            {/* TODO: Replace with your featured products description */}
            Handpicked selections from our most coveted collections
          </p>
        </motion.div>

        {/* Carousel container */}
        <div className="relative">
          {/* Main carousel */}
          <div className="relative h-[700px] md:h-[750px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full max-w-md mx-auto left-0 right-0"
              >
                {/* Product Card */}
                <div className="bg-luxury-charcoal overflow-hidden border border-luxury-gold/20">
                  {/* Product Image */}
                  <div className="relative h-96 overflow-hidden group">
                    <img
                      src={featuredProducts[currentIndex].image}
                      alt={featuredProducts[currentIndex].name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {featuredProducts[currentIndex].isNew && (
                        <span className="px-3 py-1 bg-luxury-gold text-luxury-black text-xs font-semibold tracking-wider uppercase">
                          New
                        </span>
                      )}
                      {featuredProducts[currentIndex].isBestseller && (
                        <span className="px-3 py-1 bg-white text-luxury-black text-xs font-semibold tracking-wider uppercase">
                          Bestseller
                        </span>
                      )}
                      {featuredProducts[currentIndex].isLimited && (
                        <span className="px-3 py-1 bg-luxury-black text-luxury-gold border border-luxury-gold text-xs font-semibold tracking-wider uppercase">
                          Limited
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6">
                    <p className="text-luxury-gold text-xs tracking-[0.2em] uppercase mb-2">
                      {featuredProducts[currentIndex].category}
                    </p>
                    <h3 className="text-2xl font-serif font-semibold text-white mb-3">
                      {featuredProducts[currentIndex].name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {featuredProducts[currentIndex].description}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 text-luxury-gold fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-gray-400 text-sm">({featuredProducts[currentIndex].reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-serif font-bold text-luxury-gold">
                          ${featuredProducts[currentIndex].price.toLocaleString()}
                        </p>
                        {featuredProducts[currentIndex].originalPrice && (
                          <p className="text-gray-500 line-through text-sm">
                            ${featuredProducts[currentIndex].originalPrice.toLocaleString()}
                          </p>
                        )}
                      </div>
                      <button className="px-6 py-3 bg-luxury-gold text-luxury-black font-semibold text-sm tracking-wider uppercase hover:bg-luxury-gold-light transition-all duration-300">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-14 h-14 flex items-center justify-center bg-luxury-charcoal border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 shadow-gold z-10"
            aria-label="Previous product"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-14 h-14 flex items-center justify-center bg-luxury-charcoal border-2 border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-all duration-300 shadow-gold z-10"
            aria-label="Next product"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-3 mt-8">
            {featuredProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-12 h-2 bg-luxury-gold'
                    : 'w-2 h-2 bg-luxury-gold/30 hover:bg-luxury-gold/60'
                }`}
                aria-label={`Go to product ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
        >
          <button className="group px-8 py-4 bg-luxury-gold text-luxury-black font-semibold tracking-wider uppercase text-sm hover:bg-luxury-gold-light transition-all duration-300 shadow-gold-lg flex items-center gap-3 mx-auto">
            <span>View All Collections</span>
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
      </div>
    </section>
  );
};

export default Carousel;
