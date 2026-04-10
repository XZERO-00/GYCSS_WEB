import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  // Animate and unmount after 2.5s
  useEffect(() => {
    // Check if we already showed it this session (optional, but requested "first time loading")
    const hasLoaded = sessionStorage.getItem('gycss_preloader_shown');
    if (hasLoaded) {
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem('gycss_preloader_shown', 'true');
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    },
    exit: { 
      opacity: 0,
      y: -50,
      transition: { duration: 0.6, ease: 'easeInOut' }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', damping: 10, stiffness: 100 }
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#003366]"
          initial="visible"
          animate="visible"
          exit="exit"
        >
          <motion.div 
            className="flex space-x-2 text-5xl md:text-7xl font-bold text-white tracking-widest"
            variants={containerVariants}
          >
            {['G', 'Y', 'C', 'S', 'S'].map((letter, index) => (
              <motion.span 
                key={index} 
                variants={letterVariants}
                className={index === 0 ? "text-[#008080]" : ""}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.div 
             className="mt-8 overflow-hidden rounded-full h-1 w-48 bg-white/20"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1.5 }}
          >
            <motion.div 
              className="h-full bg-[#008080]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1, delay: 1.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
