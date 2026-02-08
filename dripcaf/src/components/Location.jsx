import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Navigation, ExternalLink } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="bg-[#FFFBF7] py-28 px-6 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex flex-col items-center mb-20">
          <span className="text-[#8b5e34] font-black uppercase tracking-[0.3em] text-sm mb-4">Visit Us</span>
          <h2 className="text-5xl md:text-6xl font-black text-[#3d2b1f] tracking-tighter text-center">
            The Drip <span className="text-[#8b5e34]">Destination</span>
          </h2>
          <div className="h-1.5 w-16 bg-[#8b5e34] mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[40px] overflow-hidden shadow-2xl border border-orange-50/50">
          <div className="lg:col-span-5 bg-[#3d2b1f] p-12 lg:p-16 text-[#f3e9dc] flex flex-col justify-between">
            <div>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#8b5e34] flex items-center justify-center text-white">
                    <MapPin size={20} />
                  </div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-[#8b5e34]">Our Home</h4>
                </div>
                <p className="text-2xl font-bold leading-snug">
                  Poblacion, Near Aguilar Public Cemetery, <br />
                  <span className="text-[#8b5e34]">Aguilar, Pangasinan</span>
                </p>
                <p className="mt-4 text-[#f3e9dc]/60 italic font-medium">Located at the ERD Gas Station</p>
              </div>

              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#8b5e34] flex items-center justify-center text-white">
                    <Clock size={20} />
                  </div>
                  <h4 className="font-black uppercase tracking-widest text-xs text-[#8b5e34]">Brewing Hours</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-[#f3e9dc]/10 pb-2">
                    <span className="font-bold">Sun — Wed</span>
                    <span className="text-[#8b5e34] font-black">12PM – 9PM</span>
                  </div>
                  <div className="flex justify-between items-center opacity-40 font-bold">
                    <span>Thu — Sat</span>
                    <span className="uppercase text-xs tracking-widest">Closed</span>
                  </div>
                </div>
              </div>
            </div>

            <motion.a 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://maps.google.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-[#8b5e34] text-white p-6 rounded-2xl font-black uppercase tracking-widest transition-all"
            >
              <span className="flex items-center gap-3">
                <Navigation size={18} />
                Get Directions
              </span>
              <ExternalLink size={18} className="opacity-50" />
            </motion.a>
          </div>

          <div className="lg:col-span-7 bg-[#f3e9dc] relative min-h-[400px]">
             <iframe 
              title="DripCaf Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.6457173167445!2d120.2372222!3d15.8905556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33919b0077ef84c3%3A0x9c3c9a9a555401a9!2sDRIPCAF!5e0!3m2!1sen!2sph!4v1700000000000"
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              allowFullScreen="" loading="lazy" 
            ></iframe>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Location;