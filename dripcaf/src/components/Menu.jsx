import React from 'react';
import { motion } from 'framer-motion';

const Menu = () => {
  const menuItems = [
    { name: "Signature Cold Drip", price: "$6.50", desc: "Steeped for 18 hours for maximum clarity." },
    { name: "Oat Milk Latte", price: "$5.50", desc: "Creamy, balanced, and naturally sweet." },
    { name: "Espresso Tonic", price: "$5.00", desc: "Refreshing citrus notes with a caffeine kick." },
    { name: "Classic Pour Over", price: "$4.75", desc: "Single origin beans rotated weekly." },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemAnim = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <section id="menu" className="py-24 max-w-4xl mx-auto px-6">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl font-black text-center mb-16 uppercase tracking-tighter text-[#3d2b1f]"
      >
        On The Bar
      </motion.h2>
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-12"
      >
        {menuItems.map((item, index) => (
          <motion.div key={index} variants={itemAnim} className="flex justify-between items-end border-b border-orange-100 pb-4 group cursor-default">
            <div>
              <h4 className="text-2xl font-bold group-hover:text-[#8b5e34] transition-colors duration-300">{item.name}</h4>
              <p className="text-gray-500 italic">{item.desc}</p>
            </div>
            <span className="text-xl font-bold text-[#8b5e34]">{item.price}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Menu;