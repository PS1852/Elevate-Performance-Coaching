import React, { useState } from 'react';
import { motion } from 'framer-motion';

const LeadCapture = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        goals: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const response = await fetch('http://localhost:8000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', goals: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Submission error:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-24 bg-brand-dark relative">
            <div className="absolute inset-0 bg-brand-accent/5 backdrop-blur-3xl"></div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-black/80 border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl"
                >
                    <div className="text-center mb-10">
                        <h3 className="text-4xl font-headings text-white mb-4">Ready to <span className="text-brand-accent">Elevate?</span></h3>
                        <p className="text-gray-400 text-lg">Leave your details below and Coach Alex will contact you within 24 hours.</p>
                    </div>

                    {status === 'success' ? (
                        <div className="bg-brand-accent/20 border border-brand-accent text-white p-6 rounded-lg text-center">
                            <h4 className="text-xl font-bold mb-2">Application Received!</h4>
                            <p>We'll be in touch shortly to discuss your transformation.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-brand-accent transition-colors"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-brand-accent transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-brand-accent transition-colors"
                                />
                            </div>

                            <div>
                                <label htmlFor="goals" className="block text-sm font-medium text-gray-300 mb-2">Primary Goals</label>
                                <textarea
                                    id="goals"
                                    name="goals"
                                    rows={4}
                                    required
                                    value={formData.goals}
                                    onChange={handleChange}
                                    placeholder="Tell me about what you want to achieve..."
                                    className="w-full bg-white/5 border border-white/10 rounded-md py-3 px-4 text-white focus:outline-none focus:border-brand-accent transition-colors resize-none"
                                ></textarea>
                            </div>

                            {status === 'error' && (
                                <div className="text-brand-accent text-sm">Failed to submit. Please ensure the backend is running.</div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full btn-primary py-4 text-lg mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === 'submitting' ? 'Submitting...' : 'Apply Now'}
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default LeadCapture;
