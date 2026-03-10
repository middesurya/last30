import { motion } from 'motion/react';

export default function GlassCard({ children, className = '', hover = true, glowColor, ...props }) {
  return (
    <motion.div
      className={`glass-glow p-6 ${className}`}
      style={glowColor ? { '--card-glow': glowColor } : undefined}
      whileHover={hover ? {
        scale: 1.02,
        y: -3,
        transition: { type: 'spring', duration: 0.35, bounce: 0.3 },
      } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
