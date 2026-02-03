import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Play, Pause } from 'lucide-react';

const letterContent = [
  "My Dearest Love,",
  "",
  "As I sit here thinking of you, my heart overflows with emotions that words can barely contain. You are the first thought that greets me in the morning and the last that lingers as I drift to sleep.",
  "",
  "Every moment with you feels like a beautiful dream I never want to wake from. Your smile brightens my darkest days, and your laughter is the melody that plays in my heart.",
  "",
  "I love the way your eyes light up when you're excited, the way you tuck your hair behind your ear when you're nervous, and the way you fit perfectly in my arms.",
  "",
  "You have taught me what it means to love unconditionally, to support without question, and to cherish every single moment we share.",
  "",
  "This Valentine's Day, I want you to know that you are my everything—my partner, my best friend, my greatest adventure, and my forever love.",
  "",
  "I promise to love you more with each passing day, to stand by you through every storm, and to celebrate every joy life brings our way.",
  "",
  "You are my today and all of my tomorrows.",
  "",
  "Forever Yours,",
  "With All My Love ❤️"
];

const LoveLetter = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startTyping = useCallback(() => {
    setHasStarted(true);
    setIsTyping(true);
    setDisplayedLines(['']);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsComplete(false);
  }, []);

  const pauseTyping = useCallback(() => {
    setIsTyping(false);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  }, []);

  const resumeTyping = useCallback(() => {
    if (!isComplete) {
      setIsTyping(true);
    }
  }, [isComplete]);

  useEffect(() => {
    if (!isTyping || isComplete) return;

    const currentLine = letterContent[currentLineIndex];

    if (currentCharIndex < currentLine.length) {
      // Type next character
      typingTimeoutRef.current = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLineIndex] = currentLine.substring(0, currentCharIndex + 1);
          return newLines;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, 30 + Math.random() * 40); // Random typing speed for natural feel
    } else {
      // Move to next line
      typingTimeoutRef.current = setTimeout(() => {
        if (currentLineIndex < letterContent.length - 1) {
          setDisplayedLines(prev => [...prev, '']);
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        } else {
          setIsComplete(true);
          setIsTyping(false);
        }
      }, 400); // Pause between lines
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [isTyping, currentLineIndex, currentCharIndex, isComplete]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [displayedLines]);

  return (
    <section 
      id="letter" 
      className="relative min-h-screen w-full py-20 sm:py-32 overflow-hidden flex items-center"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-romantic-pink/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-romantic-purple/10 rounded-full blur-[120px]" />
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{ 
              y: '-100px',
              opacity: [0, 0.3, 0.3, 0]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear'
            }}
            className="absolute"
            style={{ left: `${10 + Math.random() * 80}%` }}
          >
            <Heart 
              className="text-romantic-pink/20 fill-romantic-pink/10"
              style={{ width: `${15 + Math.random() * 20}px` }}
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <Sparkles className="w-4 h-4 text-romantic-pink" />
              <span className="text-xs font-body text-white/70 uppercase tracking-[2px]">
                From My Heart
              </span>
            </motion.div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              A <span className="gradient-text">Love</span> Letter
            </h2>

            <p className="font-body text-base text-white/60">
              Words from the depths of my heart
            </p>
          </motion.div>

          {/* Letter card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-romantic-red/20 via-romantic-pink/20 to-romantic-purple/20 rounded-3xl blur-2xl opacity-50" />
            
            {/* Letter content */}
            <div className="relative glass-card rounded-3xl p-8 sm:p-12 md:p-16 min-h-[500px]">
              {/* Decorative corner hearts */}
              <div className="absolute top-6 left-6">
                <Heart className="w-6 h-6 text-romantic-pink/30 fill-romantic-pink/20" />
              </div>
              <div className="absolute top-6 right-6">
                <Heart className="w-6 h-6 text-romantic-pink/30 fill-romantic-pink/20" />
              </div>
              <div className="absolute bottom-6 left-6">
                <Heart className="w-6 h-6 text-romantic-pink/30 fill-romantic-pink/20" />
              </div>
              <div className="absolute bottom-6 right-6">
                <Heart className="w-6 h-6 text-romantic-pink/30 fill-romantic-pink/20" />
              </div>

              {/* Letter text container */}
              <div 
                ref={containerRef}
                className="font-display text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed space-y-4 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar"
              >
                <AnimatePresence>
                  {displayedLines.map((line, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`${
                        index === 0 ? 'text-2xl sm:text-3xl font-semibold gradient-text' : ''
                      } ${
                        line === '' ? 'h-4' : ''
                      } ${
                        index === displayedLines.length - 1 && isTyping ? 'typewriter-cursor' : ''
                      }`}
                    >
                      {line}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {!hasStarted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-16"
                  >
                    <motion.button
                      onClick={startTyping}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-romantic group flex items-center gap-3"
                    >
                      <span>Read My Letter</span>
                      <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </motion.button>
                    <p className="mt-4 text-sm text-white/50 font-body">
                      Click to reveal my heart
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Control buttons */}
              {hasStarted && !isComplete && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-6 right-6 flex gap-2"
                >
                  <motion.button
                    onClick={isTyping ? pauseTyping : resumeTyping}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-all"
                  >
                    {isTyping ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </motion.button>
                </motion.div>
              )}

              {/* Completion message */}
              {isComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  >
                    <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                  </motion.div>
                  <span className="text-sm text-white/60 font-body">Forever Yours</span>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
                  >
                    <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Bottom quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-12"
          >
            <p className="font-display text-xl sm:text-2xl text-white/50 italic">
              "In all the world, there is no heart for me like yours."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
