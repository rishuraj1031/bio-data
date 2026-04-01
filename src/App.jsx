import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroAnimation from './components/IntroAnimation';
import CustomCursor from './components/CustomCursor';
import Scene3D from './components/Scene3D';
import Hero from './components/Hero';
import Biodata from './components/Biodata';
import Contact from './components/Contact';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  // Smooth scroll implementation (using basic CSS behavior we added in index.css: `html { scroll-behavior: smooth; }` ideally)
  // Let's ensure html has smooth scroll
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      {/* Optional: Only show Custom Cursor on Desktop devices */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <AnimatePresence>
        {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>
      
      {!showIntro && (
        <main className="relative bg-royal-dark text-white font-sans antialiased animate-[fadeIn_1s_ease-in]">
          <Scene3D />
          <Hero />
          <Biodata />
          <Contact />
        </main>
      )}
    </>
  );
}

export default App;
