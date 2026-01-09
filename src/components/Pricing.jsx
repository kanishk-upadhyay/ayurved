import React from 'react';
import { motion } from 'framer-motion';

/**
 * Pricing Component
 * 
 * Displays product purchasing options in a card grid layout.
 * Highlights the "Most Popular" option.
 * 
 * @component
 * @returns {JSX.Element} The pricing/shop section
 */
const Pricing = () => {
  return (
    <section id="shop" className="relative py-24 bg-base overflow-hidden">
      {/* Subtle background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(166,227,161,0.05),transparent_40%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold font-primary text-center mb-16 text-text drop-shadow-lg"
        >
          Choose Your Wellness Journey
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -10, borderColor: "rgba(255, 251, 235, 0.3)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-surface0 p-10 rounded-3xl text-center borderBorder border-surface1/20 flex flex-col items-center shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl text-subtext1 mb-4 font-primary">Single Shot</h3>
            <div className="text-5xl font-bold text-text mb-4">$4.99</div>
            <p className="text-subtext0 font-sans mb-8">Perfect for a quick boost.</p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-3 rounded-full font-bold border border-peach text-peach hover:bg-peach hover:text-mantle w-full transition-all duration-300">Add to Cart</motion.button>
          </motion.div>

          {/* Card 2 (Popular) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-mantle p-12 rounded-3xl text-center border-2 border-peach relative transform md:scale-105 shadow-2xl shadow-black/30 z-10 flex flex-col items-center"
          >
            <div className="absolute -top-4 bg-peach px-6 py-2 rounded-full text-mantle text-xs font-bold font-sans uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
            <h3 className="text-3xl text-peach mb-4 font-primary">7-Day Pack</h3>
            <div className="text-6xl font-bold text-text mb-4">$29.99</div>
            <p className="text-subtext1 font-sans mb-10">Build a healthy habit.</p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 rounded-full font-bold bg-peach text-mantle hover:shadow-peach/30 hover:shadow-xl w-full transition-all duration-300">Add to Cart</motion.button>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ y: -10, borderColor: "rgba(255, 251, 235, 0.3)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-surface0 p-10 rounded-3xl text-center border border-surface1/20 flex flex-col items-center shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl text-subtext1 mb-4 font-primary">Monthly Supply</h3>
            <div className="text-5xl font-bold text-text mb-4">$99.99</div>
            <p className="text-subtext0 font-sans mb-8">Total wellness transformation.</p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-3 rounded-full font-bold border border-green text-green hover:bg-green hover:text-mantle w-full transition-all duration-300">Subscribe</motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
