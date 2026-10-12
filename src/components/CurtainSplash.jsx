import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export default function CurtainSplash({ onComplete }) {
  useEffect(() => {
    if (!siteConfig.visuals.enableSplash) {
      onComplete?.();
    }
  }, [onComplete]);

  if (!siteConfig.visuals.enableSplash) {
    return null;
  }

  const brandName = siteConfig.brand.name;

  return (
    <div className="fixed inset-0 z-[200] flex pointer-events-none overflow-hidden">
      {/* Left Curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ delay: 1.4, duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
        onAnimationComplete={onComplete}
        className="w-1/2 h-full bg-[#0a0a0a] border-r border-gold-500/20 relative"
      />

      {/* Right Curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ delay: 1.4, duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
        className="w-1/2 h-full bg-[#0a0a0a] border-l border-gold-500/20 relative"
      />

      {/* Centered Reveal of Brand Name */}
      <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(10px)' }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.88, 1, 1, 1.08],
            filter: ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(6px)']
          }}
          transition={{
            duration: 1.8,
            times: [0, 0.35, 0.7, 1],
            ease: 'easeInOut'
          }}
          className="text-center"
        >
          <span className="block text-3xl sm:text-5xl md:text-7xl font-display text-gold-500 text-glow-gold tracking-[0.25em] uppercase font-bold select-none drop-shadow-2xl">
            {brandName}
          </span>
          {siteConfig.brand.tagline && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0, 0.8, 0.8, 0], y: [10, 0, 0, -5] }}
              transition={{
                duration: 1.6,
                times: [0, 0.4, 0.7, 1],
                delay: 0.2
              }}
              className="block text-xs sm:text-sm font-sans tracking-[0.3em] uppercase text-white/60 mt-3"
            >
              {siteConfig.brand.tagline}
            </motion.span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
