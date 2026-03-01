import React from 'react';
import { motion } from 'framer-motion';

const transformations = [
    {
        id: 1,
        before: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        name: "James D.",
        time: "12 Weeks"
    },
    {
        id: 2,
        before: "https://images.unsplash.com/photo-1603287681836-b174ce5074c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1579047172169-515291e29467?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        name: "Sarah M.",
        time: "16 Weeks"
    },
    {
        id: 3,
        before: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        after: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        name: "Michael T.",
        time: "24 Weeks"
    }
];

const Gallery = () => {
    return (
        <section id="transformations" className="py-24 bg-brand-dark border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-sm text-brand-accent tracking-widest uppercase font-bold mb-2">Real Results</h2>
                    <h3 className="text-4xl md:text-5xl font-headings text-white">Client <span className="text-brand-accent">Transformations</span></h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {transformations.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group relative overflow-hidden rounded-lg bg-black"
                        >
                            <div className="flex flex-col h-[500px]">
                                <div className="relative h-1/2 w-full overflow-hidden">
                                    <span className="absolute top-4 left-4 z-20 bg-black/80 text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">Before</span>
                                    <img src={item.before} alt={`${item.name} Before`} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="relative h-1/2 w-full overflow-hidden">
                                    <span className="absolute bottom-4 right-4 z-20 bg-brand-accent text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">After ({item.time})</span>
                                    <img src={item.after} alt={`${item.name} After`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                            <div className="absolute bottom-0 left-0 p-6 z-20">
                                <h4 className="text-2xl font-headings text-white">{item.name}</h4>
                                <p className="text-gray-300 font-light">{item.time} Transformation</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="#contact" className="btn-primary inline-block">Start Your Transformation</a>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
