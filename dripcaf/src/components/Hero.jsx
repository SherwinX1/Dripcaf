import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Music2 } from 'lucide-react'; // Music2 is used for TikTok

const Hero = () => {
  // Animation variant for the social icons
  const socialIconVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <header className="flex flex-col md:flex-row items-center max-w-7xl mx-auto px-6 py-16 md:py-32 overflow-hidden relative">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left"
      >
        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 text-[#3d2b1f]">
          Modern Drip, <br />
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[#8b5e34]"
          >
            Timeless Taste.
          </motion.span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-md mx-auto md:mx-0 leading-relaxed">
          Experience the art of the perfect pour. From ethically sourced beans to our signature slow-drip process.
        </p>
        
        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-12">
          <motion.a whileHover={{ y: -5 }} href="#menu" className="bg-[#8b5e34] text-white px-10 py-4 rounded-xl font-bold shadow-xl text-center transition-shadow hover:shadow-2xl hover:shadow-[#8b5e34]/20">
            View Menu
          </motion.a>
          <motion.button whileHover={{ y: -5 }} className="border-2 border-[#8b5e34] text-[#8b5e34] px-10 py-4 rounded-xl font-bold text-center hover:bg-[#8b5e34]/5 transition-colors">
            Our Beans
          </motion.button>
        </div>

        {/* Social Icons Section */}
        {/* Social Icons Section */}
<div className="flex items-center justify-center md:justify-start gap-6 mt-8">
  <motion.span 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 0.5 }} 
    transition={{ delay: 1 }}
    className="text-xs font-black uppercase tracking-[0.2em] text-[#3d2b1f]"
  >
    Follow the drip
  </motion.span>
  
  <div className="flex gap-3">
    {[
      { icon: <Instagram size={20} />, link: "https://instagram.com/your-handle", delay: 1.1 },
      { icon: <Music2 size={20} />, link: "https://tiktok.com/@your-handle", delay: 1.2 }
    ].map((social, index) => (
      <motion.a 
        key={index}
        href={social.link}
        target="_blank"
        rel="noopener noreferrer"
        variants={socialIconVariants}
        initial="initial"
        animate="animate"
        transition={{ delay: social.delay }}
        whileHover={{ 
          y: -5, 
          backgroundColor: "#8b5e34", 
          color: "#ffffff",
          borderColor: "#8b5e34"
        }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 flex items-center justify-center rounded-xl border-2 border-[#8b5e34]/20 text-[#8b5e34] bg-white shadow-sm transition-colors duration-300"
      >
        {social.icon}
      </motion.a>
    ))}
        </div>
        </div>
      </motion.div>
      
      {/* Right Side Image Visual */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="md:w-1/2 flex justify-center"
      >
        <div className="relative group">
          <div className="absolute -inset-4 bg-[#8b5e34]/10 rounded-full blur-3xl group-hover:bg-[#8b5e34]/20 transition duration-1000"></div>
          <div className="w-72 h-72 md:w-[500px] md:h-[500px] bg-[#f3e9dc] rounded-full flex items-center justify-center border-[12px] border-white shadow-2xl relative overflow-hidden transition-transform duration-700 hover:rotate-3">
            <img 
              alt="DripCaf Logo" 
              src="/drip.png" 
              className="w-3/4 h-3/4 object-contain"
              onError={(e) => { e.target.src = "https://via.placeholder.com/400?text=DripCaf"; }}
            />
        </div>
          </div>
      </motion.div>
    </header>
  );
};

export default Hero;