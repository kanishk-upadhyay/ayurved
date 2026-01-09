import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Layout Component
 * 
 * Provides the main structural framework for the application.
 * Includes the fixed navigation header with smooth scroll behavior
 * and the application footer. Wrapper for all page content.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @returns {JSX.Element} The layout wrapper
 */
const Layout = ({ children }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-primary">
      <header
        className={`fixed top-0 left-0 width-full w-full z-50 transition-all duration-500 border-b ${scrolled
          ? 'py-4 bg-mantle/80 backdrop-blur-md border-surface0 shadow-lg'
          : 'py-6 bg-transparent border-transparent'
          }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-2xl font-bold text-text tracking-widest relative group cursor-pointer">
            AYURVED
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-peach transition-all duration-300 group-hover:w-full"></span>
          </div>

          <nav className="hidden md:flex gap-8">
            {['Shop', 'About', 'Stories'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.querySelector(`#${item.toLowerCase()}`);
                  if (element) {
                    const offset = 80; // Header height
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = element.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="text-subtext1 hover:text-peach font-sans font-medium transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-peach/50 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 text-sm font-bold bg-peach text-mantle rounded-full hover:bg-peach/90 hover:shadow-[0_0_20px_rgba(250,179,135,0.4)] transition-all duration-300 tracking-wider uppercase"
          >
            Cart (0)
          </motion.button>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-crust border-t border-surface0 py-20 text-overlay1 font-sans relative overflow-hidden">
        {/* Footer Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-green/5 via-transparent to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center gap-10">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-text to-subtext1 font-primary tracking-widest">AYURVED</div>
            <div className="flex gap-10">
              {['Terms', 'Privacy', 'Contact', 'Shipping'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-peach transition-colors uppercase text-xs tracking-[0.2em] font-bold"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="flex gap-6">
                {/* Social Placeholders */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border border-surface1 flex items-center justify-center hover:bg-surface0 hover:border-peach/50 transition-all duration-300 cursor-pointer text-overlay2 hover:text-peach">
                    <div className="w-4 h-4 bg-current rounded-sm"></div>
                  </div>
                ))}
              </div>
              <div className="text-xs opacity-40 tracking-wide mt-4">
                © {new Date().getFullYear()} Ayurved Inc. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
