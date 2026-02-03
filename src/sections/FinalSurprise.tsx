import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Check, Diamond } from 'lucide-react';

// Firework particle
interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  velocity: { x: number; y: number };
  life: number;
}

const FinalSurprise = () => {
  const [hasClickedYes, setHasClickedYes] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const particleIdRef = useRef(0);

  // Create firework explosion
  const createFirework = useCallback((x: number, y: number) => {
    const colors = ['#d41c58', '#fd4ecd', '#b52cff', '#ff6b9d', '#ffffff'];
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < 30; i++) {
      const angle = (Math.PI * 2 * i) / 30;
      const velocity = 3 + Math.random() * 3;
      
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2 + Math.random() * 4,
        velocity: {
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
        },
        life: 1,
      });
    }
    
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // Update particles
  useEffect(() => {
    if (particles.length === 0) return;

    const interval = setInterval(() => {
      setParticles(prev => 
        prev
          .map(p => ({
            ...p,
            x: p.x + p.velocity.x,
            y: p.y + p.velocity.y,
            velocity: {
              x: p.velocity.x * 0.98,
              y: p.velocity.y * 0.98 + 0.1, // gravity
            },
            life: p.life - 0.02,
          }))
          .filter(p => p.life > 0)
      );
    }, 16);

    return () => clearInterval(interval);
  }, [particles]);

  // Launch fireworks periodically
  useEffect(() => {
    if (!hasClickedYes) return;

    const launchFirework = () => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * (window.innerHeight * 0.5) + 100;
      createFirework(x, y);
    };

    // Launch initial burst
    for (let i = 0; i < 5; i++) {
      setTimeout(launchFirework, i * 200);
    }

    // Continue launching
    const interval = setInterval(() => {
      launchFirework();
    }, 1500);

    return () => clearInterval(interval);
  }, [hasClickedYes, createFirework]);

  const handleYesClick = () => {
    if (hasClickedYes) return;
    
    setHasClickedYes(true);
    
    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#d41c58', '#fd4ecd', '#b52cff', '#ff6b9d'],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#d41c58', '#fd4ecd', '#b52cff', '#ff6b9d'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Haptic feedback on mobile
    if (navigator.vibrate) {
      navigator.vibrate([50, 100, 50, 100, 200]);
    }
  };

  return (
    <section 
      id="surprise" 
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 sm:py-32 overflow-hidden flex items-center justify-center"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-dark via-[#1a0a15] to-romantic-dark" />
      
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-romantic-red/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.35, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-romantic-purple/20 rounded-full blur-[150px]"
        />
      </div>

      {/* Firework particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              opacity: particle.life,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
          />
        ))}
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{ 
              y: '-100px',
              opacity: hasClickedYes ? [0, 0.6, 0.6, 0] : [0, 0.3, 0.3, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear'
            }}
            className="absolute"
            style={{ left: `${Math.random() * 100}%` }}
          >
            <Heart 
              className={`fill-current ${hasClickedYes ? 'text-romantic-pink/50' : 'text-romantic-pink/20'}`}
              style={{ width: `${15 + Math.random() * 25}px` }}
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Pre-proposal content */}
          <AnimatePresence mode="wait">
            {!hasClickedYes ? (
              <motion.div
                key="proposal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
                >
                  <Sparkles className="w-4 h-4 text-romantic-pink" />
                  <span className="text-xs font-body text-white/70 uppercase tracking-[2px]">
                    The Big Question
                  </span>
                </motion.div>

                {/* Beating heart */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  className="mb-8"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.15, 1],
                    }}
                    transition={{ 
                      duration: 1.2, 
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="inline-block relative"
                  >
                    <div className="absolute inset-0 bg-romantic-pink/30 rounded-full blur-[60px] scale-150" />
                    <Heart className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 text-romantic-red fill-romantic-red drop-shadow-2xl" />
                    
                    {/* Pulse rings */}
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ 
                          scale: [1, 2],
                          opacity: [0.5, 0]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.6
                        }}
                        className="absolute inset-0 border-2 border-romantic-pink/50 rounded-full"
                      />
                    ))}
                  </motion.div>
                </motion.div>

                {/* Question */}
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
                >
                  Will You Be My
                  <br />
                  <span className="gradient-text">Valentine</span> Forever?
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="font-body text-base sm:text-lg text-white/60 mb-12 max-w-xl mx-auto"
                >
                  I've loved you since the moment I met you, and I'll love you until the end of time.
                </motion.p>

                {/* YES Button */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: '0 0 60px rgba(212, 28, 88, 0.6)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYesClick}
                  className="relative group"
                >
                  <div className="absolute -inset-2 bg-gradient-to-r from-romantic-red via-romantic-pink to-romantic-purple rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="relative px-12 py-6 bg-gradient-to-r from-romantic-red to-romantic-pink rounded-full flex items-center gap-3">
                    <Diamond className="w-6 h-6 text-white" />
                    <span className="font-display text-xl sm:text-2xl font-semibold text-white">
                      YES, Forever!
                    </span>
                    <Heart className="w-6 h-6 text-white fill-white" />
                  </div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="celebration"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
              >
                {/* Celebration hearts */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="relative w-48 h-48 sm:w-64 sm:h-64 mx-auto mb-8"
                >
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 45}deg) translateY(-80px)`,
                      }}
                    >
                      <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-romantic-pink fill-romantic-pink" />
                    </motion.div>
                  ))}
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Heart className="w-24 h-24 sm:w-32 sm:h-32 text-romantic-red fill-romantic-red" />
                  </motion.div>
                </motion.div>

                {/* Success message */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30 mb-6">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-xs font-body text-green-400 uppercase tracking-[2px]">
                      She Said Yes!
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                    I Knew You'd Say
                    <br />
                    <span className="gradient-text">Yes!</span>
                  </h2>

                  <p className="font-body text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                    You've made me the happiest person in the universe. 
                    I promise to love you forever and always.
                  </p>

                  {/* Final hearts animation */}
                  <div className="flex justify-center gap-4">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ 
                            duration: 1.2, 
                            repeat: Infinity, 
                            delay: i * 0.2 
                          }}
                        >
                          <Heart className="w-8 h-8 text-romantic-pink fill-romantic-pink" />
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-romantic-dark to-transparent pointer-events-none" />
    </section>
  );
};

export default FinalSurprise;
