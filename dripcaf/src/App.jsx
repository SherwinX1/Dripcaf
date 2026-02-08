import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Location from './components/Location';
import FloatingBeans from './components/FloatingBeans'; // Import here

const App = () => {
  return (
    // Relative positioning ensures the z-index of the beans stays in the background
    <div className="relative min-h-screen bg-[#FFFBF7] text-[#3d2b1f] font-sans scroll-smooth">
      
      {/* Background Layer */}
      <FloatingBeans />

      {/* Content Layer */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Location />

        <footer className="py-12 text-center bg-white border-t border-gray-100">
          <div className="text-[#8b5e34] font-black text-xl mb-4 uppercase">DRIPCAF</div>
          <p className="text-gray-400 text-sm">© 2026 DripCaf. Modern Drip, Timeless Taste.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;