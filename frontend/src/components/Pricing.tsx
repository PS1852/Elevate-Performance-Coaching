import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm text-brand-accent tracking-widest uppercase font-bold mb-2">Investment</h2>
                    <h3 className="text-4xl md:text-5xl font-headings text-white mb-8">Choose Your <span className="text-brand-accent">Plan</span></h3>

                    <div className="flex items-center justify-center gap-4">
                        <span className={`text-sm font-bold uppercase tracking-wider ${!isYearly ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="relative inline-flex h-8 w-16 items-center rounded-full bg-brand-dark border-2 border-brand-accent transition-colors focus:outline-none"
                        >
                            <span className={`inline-block h-6 w-6 transform rounded-full bg-brand-accent transition-transform duration-300 ${isYearly ? 'translate-x-8' : 'translate-x-1'}`} />
                        </button>
                        <span className={`text-sm font-bold uppercase tracking-wider ${isYearly ? 'text-white' : 'text-gray-500'}`}>Yearly <span className="text-brand-accent ml-1">(Save 20%)</span></span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Plan 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-brand-dark border border-white/10 rounded-xl p-8 hover:border-brand-accent transition-colors relative"
                    >
                        <h4 className="text-2xl font-headings text-white mb-2">Online Coaching</h4>
                        <p className="text-gray-400 mb-6">Complete programming & nutrition</p>
                        <div className="text-4xl font-headings text-white mb-8">
                            ${isYearly ? '199' : '249'}<span className="text-lg text-gray-500 font-sans font-normal">/mo</span>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {['Customized Training Program', 'Macronutrient Targets', 'Weekly Loom Check-ins', 'Video Form Review', '24/7 WhatsApp Support'].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <Check className="text-brand-accent" size={20} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#contact" className="btn-outline w-full block text-center">Select Plan</a>
                    </motion.div>

                    {/* Plan 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-b from-brand-accent/20 to-brand-dark border border-brand-accent rounded-xl p-8 relative"
                    >
                        <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-brand-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            Most Popular
                        </div>
                        <h4 className="text-2xl font-headings text-white mb-2">Hybrid Elite</h4>
                        <p className="text-gray-400 mb-6">Online + In-Person (LA Only)</p>
                        <div className="text-4xl font-headings text-white mb-8">
                            ${isYearly ? '399' : '499'}<span className="text-lg text-gray-500 font-sans font-normal">/mo</span>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {['Everything in Online Coaching', '2x In-Person Sessions / Month', 'Direct Call Access', 'Priority Booking', 'Exclusive Events Access'].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <Check className="text-brand-accent" size={20} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <a href="#contact" className="btn-primary w-full block text-center">Select Plan</a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
