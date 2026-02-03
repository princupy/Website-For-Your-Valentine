import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import Navigation from './components/custom/Navigation';
import FloatingHearts from './components/custom/FloatingHearts';
import Hero from './sections/Hero';
import OurStory from './sections/OurStory';
import LoveLetter from './sections/LoveLetter';
import MemoryGallery from './sections/MemoryGallery';
import FinalSurprise from './sections/FinalSurprise';
import Footer from './sections/Footer';
import './App.css';

// Page loader component
const PageLoader = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-romantic-dark flex flex-col items-center justify-center"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-dark via-[#1a0a12] to-romantic-dark" />
      
      {/* Animated orbs */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute w-96 h-96 bg-romantic-red/20 rounded-full blur-[100px]"
      />

      {/* Loading content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Pulsing heart */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 1.2, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="mb-8"
        >
          <Heart className="w-16 h-16 sm:w-20 sm:h-20 text-romantic-pink fill-romantic-pink" />
        </motion.div>

        {/* Loading text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-2xl sm:text-3xl font-bold text-white mb-4"
        >
          Loading <span className="gradient-text">Love</span>...
        </motion.h2>

        {/* Progress bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-romantic-red via-romantic-pink to-romantic-purple"
          />
        </div>

        {/* Loading messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 h-6"
        >
          <motion.p
            key="msg1"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2, times: [0, 0.2, 0.8, 1] }}
            className="text-sm text-white/50 font-body"
          >
            Gathering memories...
          </motion.p>
        </motion.div>
      </div>

      {/* Decorative floating hearts */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ 
            y: '-100vh',
            opacity: [0, 0.3, 0.3, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'linear'
          }}
          className="absolute"
          style={{ left: `${15 + i * 17}%` }}
        >
          <Heart 
            className="text-romantic-pink/20 fill-romantic-pink/10"
            style={{ width: `${10 + Math.random() * 15}px` }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

// Custom cursor component (desktop only)
const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if touch device
    const checkTouch = () => {
      setIsTouch(window.matchMedia('(pointer: coarse)').matches);
    };
    checkTouch();

    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: position.x - 6,
          y: position.y - 6,
          scale: isHovering ? 2 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="w-3 h-3 rounded-full bg-romantic-pink" />
      </motion.div>

      {/* Cursor ring */}
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 20,
          mass: 0.8,
        }}
      >
        <div className={`w-10 h-10 rounded-full border border-romantic-pink/50 transition-all duration-300 ${isHovering ? 'border-romantic-pink' : ''}`} />
      </motion.div>
    </>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadComplete = () => {
    setIsLoading(false);
    // Small delay before showing content for smooth transition
    setTimeout(() => setShowContent(true), 100);
  };

  return (
    <div className="relative min-h-screen bg-romantic-dark overflow-x-hidden">
      {/* Page loader */}
      <AnimatePresence mode="wait">
        {isLoading && <PageLoader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Custom cursor (desktop only) */}
      {!isLoading && <CustomCursor />}

      {/* Main content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Floating hearts background */}
            <FloatingHearts count={15} minSize={8} maxSize={25} />

            {/* Navigation */}
            <Navigation />

            {/* Main sections */}
            <main className="relative">
              <Hero />
              <OurStory />
              <LoveLetter />
              <MemoryGallery />
              <FinalSurprise />
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
