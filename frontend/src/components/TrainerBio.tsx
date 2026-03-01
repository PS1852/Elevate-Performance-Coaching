import React from 'react';
import { motion } from 'framer-motion';

const TrainerBio = () => {
    return (
        <section id="about" className="py-24 bg-brand-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-brand-accent transform translate-x-4 translate-y-4 rounded-lg"></div>
                        <img
                            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Head Coach"
                            className="relative z-10 w-full rounded-lg object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm text-brand-accent tracking-widest uppercase font-bold mb-2">The Coach</h2>
                        <h3 className="text-4xl md:text-5xl font-headings mb-6">Meet <span className="text-brand-accent">Alex</span></h3>
                        <p className="text-gray-400 mb-6 text-lg leading-relaxed">
                            Based in the heart of Los Angeles, Elevate Performance Coaching was born out of a relentless pursuit of excellence. With over a decade of experience transforming elite athletes and high-performing professionals, my methodology bridges the gap between science-backed training and iron-willed mindset.
                        </p>
                        <p className="text-gray-400 mb-8 text-lg leading-relaxed">
                            I don't just give you a workout plan. I rewire your habits, optimize your nutrition, and push you past barriers you didn't know existed.
                        </p>

                        <div className="flex items-center gap-6">
                            <div className="flex flex-col text-center">
                                <span className="text-4xl font-headings text-white">10+</span>
                                <span className="text-sm text-brand-accent uppercase tracking-wide font-bold">Years Exp</span>
                            </div>
                            <div className="w-px h-16 bg-white/20"></div>
                            <div className="flex flex-col text-center">
                                <span className="text-4xl font-headings text-white">500+</span>
                                <span className="text-sm text-brand-accent uppercase tracking-wide font-bold">Lives Changed</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default TrainerBio;
