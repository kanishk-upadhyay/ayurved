import React from 'react';
import { motion } from 'framer-motion';

const messages = [
    "100% Satisfaction Guaranteed",
    "FSSAI Approved",
    "100% Natural Ingredients",
    "Made in India",
    "Ayurvedic Formula",
    "Free Shipping"
];

/**
 * Satisfaction Component
 * 
 * An infinite marquee strip displaying trust indicators and guarantees.
 * Uses a single-track animation for seamless looping.
 * 
 * @component
 * @returns {JSX.Element} The guarantee strip
 */
const Satisfaction = () => {
    return (
        <section className="py-8 bg-green/10 border-y border-green/20 overflow-hidden relative">
            <div className="flex w-full overflow-hidden">
                <motion.div
                    className="flex whitespace-nowrap"
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                    style={{ width: "fit-content" }}
                >
                    {/* Double the content for seamless loop */}
                    {[...Array(2)].map((_, setIndex) => (
                        <div key={setIndex} className="flex gap-16 px-8">
                            {messages.map((text, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <span className="text-green w-6 h-6 flex-shrink-0">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.74Z" /><path d="m9 12 2 2 4-4" /></svg>
                                    </span>
                                    <span className="text-xl font-bold text-text font-primary whitespace-nowrap">{text}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Satisfaction;
