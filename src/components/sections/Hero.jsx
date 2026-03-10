import { motion } from 'motion/react';
import { Star, GitFork, Layers, Flame, ChevronDown } from 'lucide-react';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function Hero({ meta }) {
  const stats = [
    { icon: Star, label: 'Stars', value: meta.stars, color: '#FF9F0A' },
    { icon: GitFork, label: 'Forks', value: meta.forks, color: '#BF5AF2' },
    { icon: Layers, label: 'Sources', value: 8, color: '#0A84FF' },
    { icon: Flame, label: 'Findings', value: 16, color: '#FF453A' },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Background layers */}
      <div className="dot-grid" />
      <div className="gradient-mesh">
        <div className="gradient-mesh-extra" />
      </div>

      <motion.div
        className="relative z-10 max-w-5xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Live badge */}
        <motion.div
          className="inline-flex items-center gap-2.5 glass px-5 py-2 mb-10"
          style={{ borderRadius: 100 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: 'spring', duration: 0.6 }}
        >
          <span className="pulse-dot" />
          <span className="font-mono text-xs font-medium tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {meta.version} &middot; LIVE DATA
          </span>
        </motion.div>

        {/* Main heading — dramatic stacked */}
        <motion.h1
          className="font-extrabold leading-[0.92] mb-6"
          style={{ fontSize: 'clamp(40px, 9vw, 88px)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: 'spring', duration: 0.8, bounce: 0.25 }}
        >
          <span className="block">What Happened</span>
          <span className="block">
            in <span className="gradient-text-shimmer">AI</span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-medium mb-8 gradient-text"
          style={{ fontSize: 'clamp(18px, 3vw, 28px)', letterSpacing: '-0.01em' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', duration: 0.6 }}
        >
          in the Last 30 Days
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-base md:text-lg max-w-2xl mx-auto mb-14"
          style={{ color: 'var(--text-muted)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Real findings aggregated from Reddit, X, YouTube, TikTok, Instagram,
          Hacker News, Polymarket, and the web. Scored, ranked, and visualized.
        </motion.p>

        {/* Stats grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.5 } } }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="glass-glow flex flex-col items-center gap-1.5 py-4 px-3"
              style={{ borderRadius: 14 }}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ type: 'spring', duration: 0.5 }}
            >
              <stat.icon size={18} style={{ color: stat.color }} />
              <span className="text-xl font-bold font-display">
                <AnimatedCounter value={stat.value} />
              </span>
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#findings"
        className="absolute bottom-8 z-10 no-underline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.4 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 1 },
        }}
      >
        <ChevronDown size={22} style={{ color: 'var(--text-muted)' }} />
      </motion.a>
    </section>
  );
}
