import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Check if reduced motion is preferred
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Hook for scroll-triggered animations
export const useScrollAnimation = (
  animationCallback: (element: HTMLElement, gsapInstance: typeof gsap) => gsap.core.Timeline | gsap.core.Tween | void,
  dependencies: unknown[] = []
) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !elementRef.current) return;

    const ctx = gsap.context(() => {
      const result = animationCallback(elementRef.current!, gsap);
      if (result) {
        animationRef.current = result;
      }
    }, elementRef);

    return () => {
      ctx.revert();
    };
  }, dependencies);

  return elementRef;
};

// Hook for fade-in-up animation on scroll
export const useFadeInUp = (delay: number = 0) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !elementRef.current) return;

    const element = elementRef.current;
    
    gsap.set(element, { opacity: 0, y: 30 });

    const animation = gsap.to(element, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill();
      });
    };
  }, [delay]);

  return elementRef;
};

// Hook for staggered children animation
export const useStaggerAnimation = (staggerDelay: number = 0.1) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const container = containerRef.current;
    const children = container.children;

    gsap.set(children, { opacity: 0, y: 40 });

    const animation = gsap.to(children, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: staggerDelay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === container) st.kill();
      });
    };
  }, [staggerDelay]);

  return containerRef;
};

// Hook for parallax effect
export const useParallax = (speed: number = 0.5) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !elementRef.current) return;

    const element = elementRef.current;

    const animation = gsap.to(element, {
      y: () => window.innerHeight * speed * 0.5,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === element) st.kill();
      });
    };
  }, [speed]);

  return elementRef;
};

// Hook for horizontal scroll section
export const useHorizontalScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current || !scrollRef.current) return;

    const container = containerRef.current;
    const scrollContent = scrollRef.current;

    const scrollWidth = scrollContent.scrollWidth - window.innerWidth;

    const animation = gsap.to(scrollContent, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: () => `+=${scrollWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === container) st.kill();
      });
    };
  }, []);

  return { containerRef, scrollRef };
};

// Hook for 3D tilt effect on hover
export const use3DTilt = () => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !elementRef.current) return;

    const element = elementRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      gsap.to(element, {
        rotateX: Math.max(-10, Math.min(10, rotateX)),
        rotateY: Math.max(-10, Math.min(10, rotateY)),
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return elementRef;
};

// Hook for text reveal animation
export const useTextReveal = () => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !textRef.current) return;

    const text = textRef.current;
    const words = text.innerText.split(' ');
    text.innerHTML = words.map(word => 
      `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-full">${word}</span></span>`
    ).join(' ');

    const spans = text.querySelectorAll('span > span');

    const animation = gsap.to(spans, {
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: text,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === text) st.kill();
      });
    };
  }, []);

  return textRef;
};

// Hook for heartbeat animation
export const useHeartbeat = (intensity: number = 1) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !elementRef.current) return;

    const element = elementRef.current;

    const animation = gsap.to(element, {
      scale: 1 + 0.08 * intensity,
      duration: 0.14,
      repeat: -1,
      repeatDelay: 0.86,
      yoyo: true,
      ease: 'power1.inOut',
    });

    return () => {
      animation.kill();
    };
  }, [intensity]);

  return elementRef;
};

export default {
  useScrollAnimation,
  useFadeInUp,
  useStaggerAnimation,
  useParallax,
  useHorizontalScroll,
  use3DTilt,
  useTextReveal,
  useHeartbeat,
};
