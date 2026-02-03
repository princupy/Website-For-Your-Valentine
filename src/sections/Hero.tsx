import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Heart, ChevronDown, Music } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Title animation - word by word reveal
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.word');
        gsap.fromTo(words, 
          { y: 60, opacity: 0, rotateX: 15 },
          { 
            y: 0, 
            opacity: 1, 
            rotateX: 0,
            duration: 0.8, 
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.5
          }
        );
      }

      // Subtitle blur-in animation
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          { filter: 'blur(10px)', opacity: 0 },
          { 
            filter: 'blur(0px)', 
            opacity: 1, 
            duration: 0.8,
            ease: 'power2.out',
            delay: 1.2
          }
        );
      }

      // CTA elastic pop
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { scale: 0, opacity: 0 },
          { 
            scale: 1, 
            opacity: 1, 
            duration: 0.7,
            ease: 'elastic.out(1, 0.5)',
            delay: 1.6
          }
        );
      }

      // Heart 3D float in
      if (heartRef.current) {
        gsap.fromTo(heartRef.current,
          { z: -200, opacity: 0, rotateY: -30 },
          { 
            z: 0, 
            opacity: 1, 
            rotateY: 0,
            duration: 1.2,
            ease: 'power3.out',
            delay: 0.8
          }
        );

        // Continuous floating animation
        gsap.to(heartRef.current, {
          y: -15,
          rotation: 2,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToStory = () => {
    const element = document.getElementById('story');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-dark via-[#1a0a12] to-romantic-dark" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-romantic-red/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-romantic-purple/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-romantic-pink/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: '100vh',
              x: `${Math.random() * 100}%`,
              opacity: 0 
            }}
            animate={{ 
              y: '-100px',
              opacity: [0, 0.4, 0.4, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear'
            }}
            className="absolute"
            style={{ left: `${Math.random() * 100}%` }}
          >
            <Heart 
              className="text-romantic-pink/30 fill-romantic-pink/20"
              style={{ 
                width: `${10 + Math.random() * 20}px`,
                height: `${10 + Math.random() * 20}px`
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
              </motion.div>
              <span className="text-xs sm:text-sm font-body text-white/70 uppercase tracking-[2px]">
                Valentine's Day 2026
              </span>
            </motion.div>

            <h1 
              ref={titleRef}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 perspective-1000"
            >
              <span className="word inline-block">Happy</span>{' '}
              <span className="word inline-block gradient-text">Valentine's</span>{' '}
              <span className="word inline-block">Day</span>
              <br />
              <span className="word inline-block text-romantic-pink">My</span>{' '}
              <span className="word inline-block text-romantic-pink">Love</span>{' '}
              <motion.span 
                className="word inline-block"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                <Heart className="inline-block w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-romantic-red fill-romantic-red" />
              </motion.span>
            </h1>

            <p 
              ref={subtitleRef}
              className="font-body text-base sm:text-lg text-white/70 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Every moment with you is a treasure, every heartbeat a reminder of how deeply I love you. 
              This is our story, written in the stars.
            </p>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                onClick={scrollToStory}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="btn-romantic group"
              >
                <span className="flex items-center justify-center gap-2">
                  Our Journey
                  <Heart className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full font-body text-sm uppercase tracking-[2px] border border-white/20 text-white/80 hover:bg-white/5 hover:border-white/30 transition-all flex items-center justify-center gap-2"
              >
                <Music className="w-4 h-4" />
                Play Our Song
              </motion.button>
            </div>
          </div>

          {/* Right: 3D Heart */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end perspective-1200">
            <motion.div
              ref={heartRef}
              className="relative preserve-3d"
              whileHover={{ scale: 1.05, rotateY: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Glow effect behind heart */}
              <div className="absolute inset-0 bg-romantic-pink/30 rounded-full blur-[80px] scale-150" />
              
              {/* Main heart */}
              <motion.div
                animate={{ 
                  boxShadow: [
                    '0 0 60px rgba(212, 28, 88, 0.4)',
                    '0 0 100px rgba(253, 78, 205, 0.6)',
                    '0 0 60px rgba(212, 28, 88, 0.4)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80"
              >
                <svg 
                  viewBox="0 0 200 200" 
                  className="w-full h-full drop-shadow-2xl"
                >
                  <defs>
                    <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d41c58" />
                      <stop offset="50%" stopColor="#fd4ecd" />
                      <stop offset="100%" stopColor="#b52cff" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M100 180L85 165C40 125 15 95 15 60C15 32 37 10 65 10C82 10 95 20 100 30C105 20 118 10 135 10C163 10 185 32 185 60C185 95 160 125 115 165L100 180Z"
                    fill="url(#heartGradient)"
                    filter="url(#glow)"
                  />
                </svg>

                {/* Sparkle effects */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full"
                    style={{
                      top: `${20 + Math.random() * 60}%`,
                      left: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </motion.div>

              {/* Orbiting mini hearts */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    top: '50%',
                    left: '50%',
                  }}
                  animate={{
                    x: Math.cos((i * Math.PI) / 2) * 120,
                    y: Math.sin((i * Math.PI) / 2) * 120,
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'linear',
                  }}
                >
                  <Heart 
                    className="w-4 h-4 text-romantic-pink/60 fill-romantic-pink/40"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-body text-white/50 uppercase tracking-[2px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
