import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="sticky top-0 z-50 bg-[#FFFBF7]/90 backdrop-blur-md border-b border-orange-100"
  >
    <div className="flex justify-between items-center p-6 max-w-7xl mx-auto">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="text-2xl font-black tracking-tighter text-[#8b5e34] cursor-pointer"
      >
        DRIPCAF
      </motion.div>
      <div className="space-x-8 hidden md:flex font-semibold text-sm uppercase tracking-wider text-[#3d2b1f]">
        {['Menu', 'About', 'Location'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#8b5e34] transition-colors relative group">
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#8b5e34] transition-all group-hover:w-full"></span>
          </a>
        ))}
      </div>
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-[#5c3d2e] text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-[#3d2b1f] transition-all"
      >
        Order Now
      </motion.button>
    </div>
  </motion.nav>
);

export default Navbar;