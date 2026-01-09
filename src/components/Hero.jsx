import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Assets
import heroBg from '../assets/background-leaves.jpg';
import heroProduct from '../assets/hero.png';

/**
 * Hero Component
 * 
 * The initial landing screen of the application.
 * Features a parallax background, product showcase, and primary CTAs.
 * animate-in effects for text and images.
 * 
 * @component
 * @returns {JSX.Element} The hero section
 */
const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]); // Reduced parallax speed for subtle feel
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center text-center overflow-hidden bg-base">
      {/* Background with overlay */}
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img
          src={heroBg}
          alt="Herbal ingredients background"
          className="w-full h-full object-cover mix-blend-overlay opacity-60"
        />
      </motion.div>

      <div className="container relative z-20 mx-auto px-6 pt-20">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} // Custom easeOutCubic
            className="mb-10 w-64 md:w-80"
          >
            <img src={heroProduct} alt="Turmeric & Ginger Wellness Shots" className="w-full h-auto drop-shadow-3xl" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-[6rem] leading-none mb-6 text-text font-bold font-primary tracking-[-2.4px] drop-shadow-lg"
          >
            Boost Immunity in Just One Shot
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-xl md:text-2xl text-subtext1 mb-12 font-sans font-light max-w-3xl mx-auto leading-relaxed tracking-wide"
          >
            Experience the power of Ayurveda with our 100% natural immunity boosters.<br className="hidden md:block" />
            Revitalize your body and mind instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 text-lg font-bold text-mantle uppercase tracking-wider rounded-full bg-peach shadow-lg hover:shadow-2xl hover:bg-peach/90 transition-all duration-300"
            >
              Shop Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 text-lg font-bold text-mantle uppercase tracking-wider rounded-full bg-green shadow-lg hover:shadow-2xl hover:bg-green/90 transition-all duration-300"
            >
              Try 7-Day Pack
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
