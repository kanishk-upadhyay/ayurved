import React from 'react';
import { motion } from 'framer-motion';

// Assets
import aboutImg from '../assets/about.png';

/**
 * About Component
 * 
 * Tells the brand story with a text and image split layout.
 * Features fade-in animations and a "Our Story" badge.
 * 
 * @component
 * @returns {JSX.Element} The about section
 */
const About = () => {
    return (
        <section id="about" className="py-32 lg:py-40 bg-base text-text overflow-hidden relative">
            {/* Background decoration */}

            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green/5 via-green/5 to-transparent pointer-events-none blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-peach/5 blur-3xl rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-2 rounded-full bg-peach/10 border border-peach/20 mb-8 backdrop-blur-sm">
                            <span className="text-peach uppercase tracking-widest text-xs font-bold">Our Story</span>
                        </div>


                        <h2 className="text-4xl md:text-5xl font-bold mb-8 font-primary leading-tight">
                            Ancient Wisdom,<br />
                            <span className="text-green">Modern Science</span>
                        </h2>

                        <div className="space-y-6 text-subtext0 font-sans text-lg">
                            <p>
                                Our journey began with a simple question: How can we bring the 5,000-year-old healing tradition of Ayurveda into the fast-paced modern world?
                            </p>
                            <p>
                                We source the purest ingredients from the foothills of the Himalayas, crafting potent formulations that work in harmony with your body. No synthetic fillers, just pure nature.
                            </p>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-10 px-8 py-4 rounded-xl bg-surface0 border border-surface1 hover:border-peach text-text hover:text-peach font-bold text-lg flex items-center gap-4 group transition-all duration-300 shadow-lg hover:shadow-peach/10"
                        >
                            Read Our Full Story
                            <span className="bg-peach/10 p-2 rounded-lg group-hover:bg-peach group-hover:text-mantle transition-all duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                            </span>
                        </motion.button>
                    </motion.div>

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}

                        transition={{ duration: 0.8 }}
                        className="relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-peach/20 to-green/20 rounded-3xl transform rotate-6 scale-105 group-hover:rotate-3 transition-transform duration-500"></div>
                        <img
                            src={aboutImg}
                            alt="Ayurvedic herbs and preparation"
                            className="relative shadow-2xl rounded-2xl w-auto max-w-sm mx-auto object-cover grayscale-[10%] group-hover:grayscale-0 transition-all duration-500 border border-white/5"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
