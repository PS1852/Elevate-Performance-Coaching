import React from 'react';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#050505] pt-16 pb-8 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <a href="#" className="font-headings text-3xl font-bold tracking-wider text-white mb-6 inline-block">
                            ELEVATE<span className="text-brand-accent">.</span>
                        </a>
                        <p className="text-gray-400 max-w-sm mb-6">
                            LA's premier high-performance coaching. Stop making excuses and start dominating your potential today.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-accent hover:text-white transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-accent hover:text-white transition-all">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-accent hover:text-white transition-all">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-headings text-lg text-white mb-4 uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><a href="#about" className="text-gray-400 hover:text-brand-accent transition-colors">About Coach</a></li>
                            <li><a href="#transformations" className="text-gray-400 hover:text-brand-accent transition-colors">Success Stories</a></li>
                            <li><a href="#pricing" className="text-gray-400 hover:text-brand-accent transition-colors">Programs</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-brand-accent transition-colors">Book Consult</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-headings text-lg text-white mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li>Los Angeles, CA</li>
                            <li><a href="mailto:elevateperformancecoach@gmail.com" className="hover:text-brand-accent transition-colors">elevateperformancecoach@gmail.com</a></li>
                            <li><a href="tel:+13105550147" className="hover:text-brand-accent transition-colors">+1 310 555 0147</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm mb-4 md:mb-0">
                        &copy; {new Date().getFullYear()} Elevate Performance Coaching. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
