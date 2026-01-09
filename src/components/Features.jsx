import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Assets
import featuresImg from '../assets/features.png';

const icons = {
  energy: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
  ),
  shield: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
  ),
  leaf: (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.77 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
  )
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

/**
 * Features Component
 * 
 * Highlights key selling points of the product with icon-text pairs.
 * Includes a rolling bottle animation triggered by scroll.
 * 
 * @component
 * @returns {JSX.Element} The features section
 */
const Features = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"] // Finishes earlier (when centered)
  });

  const x = useTransform(scrollYProgress, [0, 1], [-400, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-360, 0]);

  return (
    <section ref={ref} className="py-24 bg-mantle text-text overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image Side */}
          <motion.div
            style={{ x, rotate }}
            className="relative"
          >
            <img
              src={featuresImg}
              alt="Natural Ayurvedic Ingredients"
              className="relative z-10 w-full max-w-xs mx-auto hover:scale-105 transition-transform duration-700 ease-out"
            />
          </motion.div>

          {/* Content Side */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-10"
          >
            <motion.h2 variants={item} className="text-5xl md:text-6xl font-bold font-primary mb-8 text-text leading-tight pt-4">
              Why Choose Our Wellness Shots?
            </motion.h2>

            <motion.div variants={item} className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-surface0 text-green flex items-center justify-center group-hover:bg-green group-hover:text-mantle transition-all duration-500 shadow-sm group-hover:shadow-lg">
                {icons.energy}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-text group-hover:text-green transition-colors duration-300">Quick Energy Boost</h3>
                <p className="font-sans text-lg text-subtext0 leading-relaxed">Revitalize your body instantly with our potent natural formula designed for active lifestyles.</p>
              </div>
            </motion.div>

            <motion.div variants={item} className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-surface0 text-green flex items-center justify-center group-hover:bg-green group-hover:text-mantle transition-all duration-500 shadow-sm group-hover:shadow-lg">
                {icons.shield}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-text group-hover:text-green transition-colors duration-300">Immunity Defense</h3>
                <p className="font-sans text-lg text-subtext0 leading-relaxed">Strengthen your body's natural defenses with ancient Ayurvedic herbs and minerals.</p>
              </div>
            </motion.div>

            <motion.div variants={item} className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-surface0 text-green flex items-center justify-center group-hover:bg-green group-hover:text-mantle transition-all duration-500 shadow-sm group-hover:shadow-lg">
                {icons.leaf}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-text group-hover:text-green transition-colors duration-300">100% Natural</h3>
                <p className="font-sans text-lg text-subtext0 leading-relaxed">Pure ingredients sourced directly from nature, with no artificial preservatives or additives.</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Features;
