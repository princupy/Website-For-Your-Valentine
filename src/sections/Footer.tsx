import { motion } from 'framer-motion';
import { Heart, Instagram, Twitter, Facebook, Music, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Music, href: '#', label: 'TikTok' },
  { icon: Mail, href: '#', label: 'Email' },
];

const Footer = () => {
  return (
    <footer className="relative w-full py-16 sm:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black to-romantic-dark" />
      
      {/* Glow effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-romantic-pink/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            {/* Heart decoration */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Heart className="w-12 h-12 sm:w-16 sm:h-16 text-romantic-pink fill-romantic-pink" />
            </motion.div>

            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Made with <span className="gradient-text">Love</span>
            </h3>

            <p className="font-body text-sm sm:text-base text-white/60 max-w-md mx-auto">
              Crafted with care for the one who holds my heart. 
              Every line of code, every animation, every heartbeat—it's all for you.
            </p>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center gap-4 mb-12"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-romantic-pink/20 hover:border-romantic-pink/30 hover:text-romantic-pink transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />

          {/* Bottom text */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <p className="font-body text-xs sm:text-sm text-white/40 mb-2">
              © 2026 Valentine's Day. All rights reserved.
            </p>
            <p className="font-body text-xs text-white/30 flex items-center justify-center gap-2">
              Made with 
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                <Heart className="w-3 h-3 text-romantic-pink fill-romantic-pink inline" />
              </motion.span>
              for my forever Valentine
            </p>
          </motion.div>
        </div>
      </div>

      {/* Floating mini hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ 
              y: '-100%',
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
              style={{ width: `${8 + Math.random() * 12}px` }}
            />
          </motion.div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
