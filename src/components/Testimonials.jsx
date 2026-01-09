import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        role: "Yoga Instructor",
        image: "https://randomuser.me/api/portraits/women/24.jpg",
        text: "I've tried many immunity boosters, but this is the only one that actually works without making me feel jittery. It's now a staple in my morning routine."
    },
    {
        id: 2,
        name: "Vikram Malhotra",
        role: "Software Engineer",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        text: "Working long hours used to drain me completely. Since I started taking these shots, my energy levels are consistent throughout the day. Highly recommend!"
    },
    {
        id: 3,
        name: "Ananya Patel",
        role: "Fitness Enthusiast",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        text: "Love that it's 100% natural. The taste is authentic and you can really feel the ginger and turmeric working. My recovery times have improved too."
    }
];

/**
 * Testimonials Component
 * 
 * Displays customer reviews in a grid layout.
 * Features hover effects on cards for interactivity.
 * 
 * @component
 * @returns {JSX.Element} The testimonials section
 */
const Testimonials = () => {
    return (
        <section id="stories" className="py-24 bg-base relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-peach/5 blur-3xl rounded-l-full pointer-events-none"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-green font-bold tracking-widest uppercase text-sm mb-4 block">Community Love</span>
                    <h2 className="text-5xl font-bold font-primary text-text">Real Stories, Real Results</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="bg-mantle p-8 rounded-3xl border border-surface1 hover:border-green/50 transition-all duration-300 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-8 right-8 text-surface1/50">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="opacity-20"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" /></svg>
                            </div>

                            <p className="text-subtext0 font-sans italic mb-8 relative z-10">"{t.text}"</p>

                            <div className="flex items-center gap-4">
                                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-green" />
                                <div>
                                    <h4 className="font-bold text-text">{t.name}</h4>
                                    <span className="text-xs text-subtext1 uppercase tracking-wider">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
