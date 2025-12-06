import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add your form submission logic here (e.g., send to backend API or email service)
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry. We will contact you within 24 hours.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-luxury-black via-luxury-charcoal/50 to-luxury-black overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-40 right-0 w-[600px] h-[600px] bg-luxury-gold/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-40 left-0 w-[500px] h-[500px] bg-luxury-gold/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Section Header */}
            <div>
              <p className="text-luxury-gold text-sm tracking-[0.3em] uppercase mb-4 font-light">
                Get In Touch
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                Begin Your
                <br />
                <span className="text-gradient-gold">Luxury Journey</span>
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Whether you seek a timeless masterpiece or wish to create a bespoke design, 
                our artisans are ready to bring your vision to life.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-luxury-gold/10 rounded-lg border border-luxury-gold/20">
                  <svg className="w-5 h-5 text-luxury-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Phone</h3>
                  <p className="text-gray-400">0000000000</p>
                  <p className="text-gray-500 text-sm">Mon-Sat, 10AM-7PM</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-luxury-gold/10 rounded-lg border border-luxury-gold/20">
                  <svg className="w-5 h-5 text-luxury-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <p className="text-gray-400">concierge@radiante.com</p>
                  <p className="text-gray-500 text-sm">We reply within 24 hours</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-luxury-gold/10 rounded-lg border border-luxury-gold/20">
                  <svg className="w-5 h-5 text-luxury-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">Visit Our Atelier</h3>
                  <p className="text-gray-400">Agdal, Rabat</p>
                  <p className="text-gray-400">Morocco</p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Agdal+Rabat+Morocco"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-gold text-sm hover:bg-luxury-gold/20 transition-all duration-300 group"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                    <span className="group-hover:tracking-wider transition-all duration-300">View on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-white font-semibold mb-4">Follow Our Journey</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 flex items-center justify-center border-2 border-luxury-gold/30 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300">
                  <span className="text-luxury-gold text-sm">IG</span>
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border-2 border-luxury-gold/30 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300">
                  <span className="text-luxury-gold text-sm">FB</span>
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center border-2 border-luxury-gold/30 hover:border-luxury-gold hover:bg-luxury-gold/10 transition-all duration-300">
                  <span className="text-luxury-gold text-sm">PT</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-luxury-charcoal p-8 md:p-10 border border-luxury-gold/20"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-white text-sm font-light tracking-wider uppercase mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-luxury-black border border-luxury-gold/20 text-white placeholder-gray-500 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-white text-sm font-light tracking-wider uppercase mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-luxury-black border border-luxury-gold/20 text-white placeholder-gray-500 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  placeholder="your@email.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-white text-sm font-light tracking-wider uppercase mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-luxury-black border border-luxury-gold/20 text-white placeholder-gray-500 focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className="block text-white text-sm font-light tracking-wider uppercase mb-2">
                  Service Interest *
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-luxury-black border border-luxury-gold/20 text-white focus:border-luxury-gold focus:outline-none transition-colors duration-300"
                >
                  <option value="">Select a service</option>
                  <option value="purchase">Purchase Inquiry</option>
                  <option value="bespoke">Bespoke Design</option>
                  <option value="consultation">Private Consultation</option>
                  <option value="repair">Repair & Restoration</option>
                  <option value="appraisal">Jewelry Appraisal</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-white text-sm font-light tracking-wider uppercase mb-2">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-luxury-black border border-luxury-gold/20 text-white placeholder-gray-500 focus:border-luxury-gold focus:outline-none transition-colors duration-300 resize-none"
                  placeholder="Tell us about your vision..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-luxury-gold text-luxury-black font-semibold tracking-[0.2em] uppercase text-sm hover:bg-luxury-gold-light transition-all duration-300 shadow-gold-lg hover:shadow-gold-xl"
              >
                Send Inquiry
              </button>

              <p className="text-gray-500 text-xs text-center">
                By submitting this form, you agree to our privacy policy. 
                We respect your privacy and will never share your information.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
