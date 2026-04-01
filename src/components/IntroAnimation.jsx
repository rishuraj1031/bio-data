import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function IntroAnimation({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show text for 3 seconds, then start fading out
    const fadeOutTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);

    // Call onComplete after fade out animation (1s duration) finishes
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-royal-dark"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-heading text-transparent bg-clip-text bg-gradient-to-r from-royal-gold to-yellow-200 drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">
          श्री गणेशाय नमः
        </h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
          className="h-[2px] bg-gradient-to-r from-transparent via-royal-gold to-transparent mt-8"
        />
      </motion.div>
    </motion.div>
  );
}
