import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-brand-dark/95 backdrop-blur-sm border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <a href="#" className="font-headings text-2xl font-bold tracking-wider text-white">
                            ELEVATE<span className="text-brand-accent">.</span>
                        </a>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
                            <a href="#transformations" className="hover:text-brand-accent transition-colors">Results</a>
                            <a href="#pricing" className="hover:text-brand-accent transition-colors">Pricing</a>
                            <a href="#contact" className="btn-primary py-2 px-6">Book Now</a>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-brand-accent">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-brand-dark border-b border-white/10">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium">About</a>
                        <a href="#transformations" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium">Results</a>
                        <a href="#pricing" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium">Pricing</a>
                        <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 font-headings text-brand-accent">Book Now</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
