import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const TYPEWRITER_TEXTS = [
  "Simple",
  "Responsible",
  "Family Oriented",
  "Engineer"
];

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % TYPEWRITER_TEXTS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      {/* Container */}
      <div className="container mx-auto px-6 z-10 flex flex-col items-center justify-center text-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center"
        >
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-[1px] bg-royal-gold"></div>
            <span className="text-royal-gold uppercase tracking-widest text-sm">Welcome</span>
            <div className="w-12 h-[1px] bg-royal-gold"></div>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
            Anand Singh
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6 font-light">
            Mechanical Engineer
          </h2>
          
          <div className="h-10 text-xl md:text-2xl text-royal-gold-light mt-4 flex items-center justify-center">
            <span className="mr-2">I am </span>
            <motion.span
              key={textIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="font-semibold border-b-2 border-royal-gold pb-1"
            >
              {TYPEWRITER_TEXTS[textIndex]}
            </motion.span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
