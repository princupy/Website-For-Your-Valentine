import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

interface HeartParticle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  element: HTMLDivElement | null;
}

interface FloatingHeartsProps {
  count?: number;
  className?: string;
  minSize?: number;
  maxSize?: number;
  color?: string;
}

const FloatingHearts = ({ 
  count = 20, 
  className = '', 
  minSize = 10, 
  maxSize = 30,
  color = '#fd4ecd'
}: FloatingHeartsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heartsRef = useRef<HeartParticle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const isActiveRef = useRef(true);

  const createHeart = useCallback((): HeartParticle => {
    const size = Math.random() * (maxSize - minSize) + minSize;
    return {
      x: Math.random() * 100,
      y: 100 + Math.random() * 20,
      size,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.4 + 0.2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
      element: null,
    };
  }, [minSize, maxSize]);

  const initHearts = useCallback(() => {
    if (!containerRef.current) return;

    // Clear existing hearts
    containerRef.current.innerHTML = '';
    heartsRef.current = [];

    // Create new hearts
    for (let i = 0; i < count; i++) {
      const heart = createHeart();
      const element = document.createElement('div');
      
      element.innerHTML = `
        <svg viewBox="0 0 24 24" fill="${color}" style="filter: drop-shadow(0 0 5px ${color}40);">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      `;
      
      element.style.cssText = `
        position: absolute;
        width: ${heart.size}px;
        height: ${heart.size}px;
        left: ${heart.x}%;
        top: ${heart.y}%;
        opacity: ${heart.opacity};
        transform: rotate(${heart.rotation}deg);
        pointer-events: none;
        will-change: transform, opacity;
      `;

      containerRef.current.appendChild(element);
      heart.element = element;
      heartsRef.current.push(heart);

      // Animate each heart with GSAP for smoother performance
      gsap.to(heart, {
        y: -20,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2,
      });
    }
  }, [count, color, createHeart]);

  const animate = useCallback(() => {
    if (!isActiveRef.current) return;

    heartsRef.current.forEach((heart) => {
      if (!heart.element) return;

      // Update position
      heart.y -= heart.speed;
      heart.rotation += heart.rotationSpeed;

      // Reset if off screen
      if (heart.y < -10) {
        heart.y = 110;
        heart.x = Math.random() * 100;
      }

      // Apply transforms
      heart.element.style.left = `${heart.x}%`;
      heart.element.style.top = `${heart.y}%`;
      heart.element.style.transform = `rotate(${heart.rotation}deg)`;
    });

    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    isActiveRef.current = true;
    initHearts();
    animate();

    // Handle visibility change
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isActiveRef.current = false;
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      } else {
        isActiveRef.current = true;
        animate();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isActiveRef.current = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      // Kill all GSAP animations
      heartsRef.current.forEach(heart => {
        gsap.killTweensOf(heart);
      });
    };
  }, [initHearts, animate]);

  return (
    <div 
      ref={containerRef} 
      className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}
      aria-hidden="true"
    />
  );
};

export default FloatingHearts;
