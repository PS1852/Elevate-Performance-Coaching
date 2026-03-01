import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrainerBio from './components/TrainerBio';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import BookingCalendar from './components/BookingCalendar';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrainerBio />
        <Gallery />
        <Pricing />
        <BookingCalendar />
        <LeadCapture />
      </main>
      <Footer />
    </div>
  );
}

export default App;
