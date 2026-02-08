import React from 'react';
import { motion } from 'framer-motion';
import { Bean } from 'lucide-react';

const FloatingBeans = () => {
  // Increased count and varied positions for a fuller background
  const beans = [
    { top: '5%', left: '10%', size: 48, delay: 0, duration: 12, opacity: 'opacity-20' },
    { top: '15%', left: '85%', size: 28, delay: 2, duration: 15, opacity: 'opacity-15' },
    { top: '35%', left: '75%', size: 40, delay: 1, duration: 10, opacity: 'opacity-20' },
    { top: '55%', left: '5%', size: 32, delay: 4, duration: 14, opacity: 'opacity-10' },
    { top: '75%', left: '90%', size: 52, delay: 0, duration: 18, opacity: 'opacity-20' },
    { top: '90%', left: '20%', size: 24, delay: 3, duration: 11, opacity: 'opacity-15' },
    { top: '40%', left: '45%', size: 36, delay: 6, duration: 20, opacity: 'opacity-5' }, // Very subtle center bean
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {beans.map((bean, i) => (
        <motion.div
          key={i}
          className={`absolute text-[#8b5e34] ${bean.opacity} blur-[1px]`} 
          style={{ top: bean.top, left: bean.left }}
          initial={{ y: 0, rotate: 0 }}
          animate={{ 
            y: [0, -40, 0], 
            rotate: [0, 90, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{
            duration: bean.duration,
            repeat: Infinity,
            delay: bean.delay,
            ease: "easeInOut"
          }}
        >
          <Bean size={bean.size} />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingBeans;