import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  // TODO: Replace with your actual testimonials
  const testimonials = [
    {
      id: 1,
      name: 'Sophia Laurent',
      title: 'Art Curator',
      image: null, // TODO: Add customer photo
      testimonial: 'The craftsmanship is absolutely breathtaking. My engagement ring is not just jewelry—it\'s a work of art that I\'ll treasure forever.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'CEO',
      image: null,
      testimonial: 'Exceptional quality and unparalleled service. The custom necklace I commissioned for my wife exceeded all expectations.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Isabella Rossi',
      title: 'Fashion Designer',
      image: null,
      testimonial: 'True luxury lies in the details, and every piece from this collection embodies perfection. Simply exquisite.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-luxury-black via-luxury-charcoal/20 to-luxury-black">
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
            Client <span className="text-gradient-gold">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6" />
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            Hear from those who trust us with their most precious moments
          </p>
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative bg-luxury-charcoal p-8 border border-luxury-gold/20 hover:border-luxury-gold/50 transition-colors duration-300"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-luxury-gold/20 text-6xl font-serif">
                "
              </div>

              {/* Rating stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-luxury-gold"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial text */}
              <p className="text-gray-300 text-base leading-relaxed mb-6 font-light italic">
                {testimonial.testimonial}
              </p>

              {/* Client info */}
              <div className="flex items-center gap-4">
                {/* 
                  ========================================
                  TODO: REPLACE WITH CLIENT PHOTOS
                  ========================================
                  Recommended specs:
                  - Format: JPG, PNG, or WebP
                  - Size: 100x100px (square)
                  - Style: Professional headshot or elegant portrait
                  - Optional: Use placeholder avatars if privacy is a concern
                */}
                <div className="w-12 h-12 rounded-full bg-luxury-gold/20 border-2 border-luxury-gold flex items-center justify-center">
                  {testimonial.image ? (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-luxury-gold text-xl font-serif">
                      {testimonial.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-luxury-gold text-sm">{testimonial.title}</p>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-luxury-gold/30" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
