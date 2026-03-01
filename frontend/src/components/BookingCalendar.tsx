import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BookingCalendar = () => {
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const days = Array.from({ length: 14 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i + 1);
        return {
            date: d.getDate(),
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            full: d
        };
    });

    const times = ['06:00 AM', '07:00 AM', '09:00 AM', '12:00 PM', '04:00 PM', '06:00 PM'];

    return (
        <section className="py-24 bg-brand-dark border-y border-white/10">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-sm text-brand-accent tracking-widest uppercase font-bold mb-2">Schedule</h2>
                    <h3 className="text-4xl md:text-5xl font-headings text-white">Book a <span className="text-brand-accent">Consultation</span></h3>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#0a0a0a] rounded-xl border border-white/10 p-6 md:p-10 shadow-2xl"
                >
                    <div className="mb-8">
                        <h4 className="text-xl font-headings text-white mb-4">1. Select a Date</h4>
                        <div className="flex overflow-x-auto pb-4 gap-4 hide-scrollbar">
                            {days.map((d, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedDate(i)}
                                    className={`flex-shrink-0 w-20 h-24 rounded-lg flex flex-col items-center justify-center transition-all ${selectedDate === i ? 'bg-brand-accent text-white border-brand-accent' : 'bg-transparent border border-white/20 text-gray-400 hover:border-brand-accent hover:text-white'}`}
                                >
                                    <span className="text-sm uppercase font-bold mb-1">{d.day}</span>
                                    <span className="text-2xl font-headings">{d.date}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={`transition-opacity duration-300 ${selectedDate !== null ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                        <h4 className="text-xl font-headings text-white mb-4">2. Select a Time</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                            {times.map((t, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelectedTime(t)}
                                    className={`py-3 rounded-md font-bold text-sm transition-all ${selectedTime === t ? 'bg-brand-accent text-white' : 'bg-transparent border border-white/20 text-gray-400 hover:bg-white/5'}`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 pt-8 border-t border-white/10 text-center">
                        <a
                            href="#contact"
                            className={`btn-primary inline-block ${(!selectedDate || !selectedTime) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Continue to Details
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default BookingCalendar;
