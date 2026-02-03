import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Calendar, MapPin, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StoryEvent {
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const storyEvents: StoryEvent[] = [
  {
    date: 'June 15, 2023',
    title: 'The First Meeting',
    description: 'Our eyes met across the room, and in that instant, I knew my life would never be the same. The coffee shop smelled of rain and possibility.',
    icon: <Heart className="w-5 h-5" />,
  },
  {
    date: 'August 22, 2023',
    title: 'Our First Date',
    description: 'We walked along the beach at sunset, sharing stories and dreams. The way you laughed made the stars shine brighter that night.',
    icon: <MapPin className="w-5 h-5" />,
  },
  {
    date: 'December 25, 2023',
    title: 'First Christmas Together',
    description: 'Waking up next to you on Christmas morning, I realized that home isn\'t a place—it\'s wherever you are.',
    icon: <Calendar className="w-5 h-5" />,
  },
  {
    date: 'February 14, 2024',
    title: 'One Year of Love',
    description: '365 days of loving you, and I fall deeper with every sunrise. You are my yesterday, my today, and all of my tomorrows.',
    icon: <Star className="w-5 h-5" />,
  },
  {
    date: 'Today & Forever',
    title: 'Our Journey Continues',
    description: 'Every chapter we write together becomes my favorite. Here\'s to forever, my love.',
    icon: <Heart className="w-5 h-5" />,
  },
];

const TimelineCard = ({ event, index }: { event: StoryEvent; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className={`relative flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'} md:flex-row`}
    >
      {/* Timeline dot */}
      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-romantic-pink shadow-glow-pink z-10 hidden md:block">
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-romantic-pink"
        />
      </div>

      {/* Content card */}
      <div className={`w-full md:w-[calc(50%-40px)] ${isEven ? 'md:pr-0 md:text-right' : 'md:ml-auto md:pl-0'}`}>
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="glass-card p-6 sm:p-8 group cursor-pointer"
        >
          {/* Date badge */}
          <div className={`flex items-center gap-2 mb-4 ${isEven ? 'md:justify-end' : ''}`}>
            <span className="px-3 py-1 rounded-full bg-romantic-red/20 text-romantic-pink text-xs font-body uppercase tracking-[2px]">
              {event.date}
            </span>
            <div className="w-10 h-10 rounded-full bg-romantic-pink/20 flex items-center justify-center text-romantic-pink group-hover:bg-romantic-pink group-hover:text-white transition-all">
              {event.icon}
            </div>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-3 group-hover:text-romantic-pink transition-colors">
            {event.title}
          </h3>

          <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed">
            {event.description}
          </p>

          {/* Decorative heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className={`mt-4 ${isEven ? 'md:text-right' : ''}`}
          >
            <Heart className="inline-block w-5 h-5 text-romantic-pink/50 fill-romantic-pink/30" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const OurStory = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Timeline line draw animation
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              end: 'bottom 30%',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="story" 
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 sm:py-32 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-romantic-red/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-romantic-purple/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
          >
            <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" />
            <span className="text-xs font-body text-white/70 uppercase tracking-[2px]">
              Our Journey
            </span>
          </motion.div>

          <h2 
            ref={titleRef}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
          >
            The <span className="gradient-text">Story</span> of Us
          </h2>

          <p className="font-body text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            Every love story is beautiful, but ours is my favorite. 
            Here are the moments that made us who we are.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Center line - desktop only */}
          <div 
            ref={lineRef}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-romantic-red via-romantic-pink to-romantic-purple origin-top hidden md:block"
          />

          {/* Timeline events */}
          <div className="space-y-12 sm:space-y-16 md:space-y-24">
            {storyEvents.map((event, index) => (
              <TimelineCard key={index} event={event} index={index} />
            ))}
          </div>

          {/* Bottom decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mt-16"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-romantic-pink"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
