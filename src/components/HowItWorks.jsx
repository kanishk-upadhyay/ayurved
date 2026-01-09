import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        id: 1,
        title: "Shake",
        description: "Activate the potent herbs by giving the bottle a gentle shake.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 0 6 8" /><path d="M2 16a1 1 0 0 0 6-8" /><circle cx="12" cy="14" r="8" /><path d="M6 16v-2" /><path d="M18 16v-2" /></svg>
        )
    },
    {
        id: 2,
        title: "Take",
        description: "Drink one shot daily on an empty stomach for best results.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" x2="6" y1="2" y2="4" /><line x1="10" x2="10" y1="2" y2="4" /><line x1="14" x2="14" y1="2" y2="4" /></svg>
        )
    },
    {
        id: 3,
        title: "Feel",
        description: "Experience immediate revitalization and long-term immunity.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
        )
    }
];

/**
 * HowItWorks Component
 * 
 * Explains the usage process in three simple steps.
 * Features staggered animation for each step card.
 * 
 * @component
 * @returns {JSX.Element} The process section
 */
const HowItWorks = () => {
    return (
        <section className="py-24 bg-base relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(250,179,135,0.03),transparent_70%)] pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-peach font-bold tracking-widest uppercase text-sm mb-4 block">Simple & Effective</span>
                    <h2 className="text-5xl font-bold font-primary text-text">How It Works</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-peach/30 to-transparent -z-10"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="bg-mantle p-8 rounded-3xl border border-surface1/20 text-center relative group hover:border-peach/50 transition-colors duration-300"
                        >
                            <div className="w-24 h-24 mx-auto bg-base rounded-full flex items-center justify-center text-peach mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 border border-surface0 group-hover:border-peach">
                                {step.icon}
                            </div>
                            <h3 className="text-2xl font-bold font-primary text-text mb-4">{step.title}</h3>
                            <p className="text-subtext0 font-sans leading-relaxed">
                                {step.description}
                            </p>

                            {/* Step Number Badge */}
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-surface0 rounded-full flex items-center justify-center text-sm font-bold text-subtext1 border border-surface1">
                                {step.id}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
