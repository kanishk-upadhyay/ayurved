import React from 'react';
import { motion } from 'framer-motion';

/**
 * CTA Component
 * 
 * The final call-to-action section at the bottom of the page.
 * Features a bold design to encourage conversion.
 * 
 * @component
 * @returns {JSX.Element} The final CTA section
 */
const CTA = () => {
    return (
        <section className="py-24 bg-base relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-green rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl"
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-mantle/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold font-primary text-mantle mb-8 leading-tight">
                            Shop Your Way to <br /> Better Health
                        </h2>
                        <p className="text-mantle/80 text-xl font-sans mb-12 max-w-2xl mx-auto font-medium">
                            Join thousands of others who have transformed their daily routine with the power of Ayurveda.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 text-lg font-bold text-green bg-mantle rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 min-w-[200px]"
                            >
                                Shop Now
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-10 py-5 text-lg font-bold text-mantle border-2 border-mantle rounded-full hover:bg-mantle/10 transition-all duration-300 min-w-[200px]"
                            >
                                Gift Cards
                            </motion.button>
                        </div>

                        <div className="mt-12 flex items-center justify-center gap-2 text-mantle/90 font-bold text-sm tracking-widest uppercase">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                            Rated 4.9/5 by 10,000+ Customers
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
