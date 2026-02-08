import React from 'react';
import { motion } from 'framer-motion';
import { Bean, Droplets, Coffee } from 'lucide-react';

const About = () => {
  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4, duration: 0.8 } }
  };

  const features = [
    { icon: <Bean size={40}/>, title: "Ethically Sourced", desc: "Direct trade with farmers for premium quality." },
    { icon: <Droplets size={40}/>, title: "Slow Drip", desc: "Brewed with patience and precision." },
    { icon: <Coffee size={40}/>, title: "Modern Space", desc: "Your sanctuary for focus and flavor." }
  ];

  return (
    <section id="about" className="bg-[#5c3d2e] text-[#f3e9dc] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
        {features.map((item, i) => (
          <motion.div 
            key={i}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.5 }}
            variants={cardVariants}
            className="flex flex-col items-center"
          >
            <div className="mb-6 p-4 rounded-full bg-[#8b5e34]/20 text-[#8b5e34]">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest">{item.title}</h3>
            <p className="opacity-70 leading-relaxed max-w-xs">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;