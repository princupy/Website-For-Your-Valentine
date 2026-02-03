import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GalleryImage {
  id: number;
  src: string;
  title: string;
  description: string;
  date: string;
}

// Placeholder images - replace with actual photos
const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80',
    title: 'Our First Date',
    description: 'The beginning of our beautiful journey together.',
    date: 'August 2023',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    title: 'Sunset Walk',
    description: 'Walking hand in hand into forever.',
    date: 'September 2023',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&q=80',
    title: 'Adventure Time',
    description: 'Every adventure is better with you.',
    date: 'October 2023',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80',
    title: 'Cozy Moments',
    description: 'Home is wherever I am with you.',
    date: 'November 2023',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    title: 'Your Smile',
    description: 'The most beautiful sight in the world.',
    date: 'December 2023',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80',
    title: 'New Year Together',
    description: 'Cheers to many more years together.',
    date: 'January 2024',
  },
];

const GalleryCard = ({ 
  image, 
  index, 
  onClick 
}: { 
  image: GalleryImage; 
  index: number; 
  onClick: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { opacity: 0, y: 50, rotateY: 15 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.7,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <motion.div
      ref={cardRef}
      layoutId={`gallery-${image.id}`}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
        index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          src={image.src}
          alt={image.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <span className="text-xs font-body text-romantic-pink uppercase tracking-[2px] mb-2">
            {image.date}
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-1">
            {image.title}
          </h3>
          <p className="font-body text-sm text-white/70 line-clamp-2">
            {image.description}
          </p>
        </div>

        {/* Heart icon */}
        <motion.div
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const ImageModal = ({ 
  image, 
  onClose, 
  onPrev, 
  onNext 
}: { 
  image: GalleryImage; 
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/95 backdrop-blur-xl"
      />

      {/* Close button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        onClick={onClose}
        className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6" />
      </motion.button>

      {/* Navigation buttons */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onPrev}
        className="absolute left-4 sm:left-8 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onNext}
        className="absolute right-4 sm:right-8 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>

      {/* Image container */}
      <motion.div
        layoutId={`gallery-${image.id}`}
        className="relative z-10 max-w-5xl max-h-[85vh] w-full"
      >
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full object-contain rounded-2xl"
        />
        
        {/* Image info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl"
        >
          <span className="text-xs font-body text-romantic-pink uppercase tracking-[2px]">
            {image.date}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-2">
            {image.title}
          </h3>
          <p className="font-body text-white/70 mt-1">
            {image.description}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const MemoryGallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !titleRef.current) return;

    const ctx = gsap.context(() => {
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
    });

    return () => ctx.revert();
  }, []);

  const handlePrev = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setSelectedImage(galleryImages[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(galleryImages[nextIndex]);
  };

  return (
    <section 
      id="gallery" 
      ref={sectionRef}
      className="relative min-h-screen w-full py-20 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-romantic-red/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-romantic-purple/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6"
          >
            <Camera className="w-4 h-4 text-romantic-pink" />
            <span className="text-xs font-body text-white/70 uppercase tracking-[2px]">
              Memories
            </span>
          </motion.div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Our <span className="gradient-text">Moments</span>
          </h2>

          <p className="font-body text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            Every picture tells a story of our love. Click on any image to relive the moment.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <GalleryCard
              key={image.id}
              image={image}
              index={index}
              onClick={() => setSelectedImage(image)}
            />
          ))}
        </div>

        {/* View more hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-white/50 flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink/50" />
            More beautiful memories to come
            <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink/50" />
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <ImageModal
            image={selectedImage}
            onClose={() => setSelectedImage(null)}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default MemoryGallery;
