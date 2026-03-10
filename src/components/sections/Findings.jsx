import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { Flame, TrendingUp } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';
import { CATEGORIES } from '../../lib/constants';

function formatEngagement(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

export default function Findings({ findings }) {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? findings
    : findings.filter((f) => f.category === active);

  return (
    <SectionWrapper id="findings">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Research</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          Top Findings
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          16 topics researched across 8 platforms. Here's what's actually trending.
        </p>
      </div>

      {/* Filter tabs */}
      <LayoutGroup>
        <div className="flex flex-wrap justify-center gap-1.5 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="relative px-4 py-2 text-sm font-medium bg-transparent border-none cursor-pointer transition-colors duration-200"
              style={{
                color: active === cat ? 'var(--text-primary)' : 'var(--text-muted)',
                borderRadius: 100,
                fontFamily: 'var(--font-sans)',
              }}
            >
              {active === cat && (
                <motion.div
                  layoutId="findings-tab"
                  className="absolute inset-0"
                  style={{
                    borderRadius: 100,
                    zIndex: -1,
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 0 20px -4px var(--glow-primary)',
                  }}
                  transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
                />
              )}
              {cat}
            </button>
          ))}
        </div>
      </LayoutGroup>

      {/* Findings grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((f) => (
            <motion.div
              key={f.title}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -8 }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
            >
              <GlassCard className="h-full flex flex-col relative overflow-hidden">
                {/* Top color accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${f.color}, transparent)` }}
                />

                {/* Subtle color wash */}
                <div
                  className="absolute top-0 left-0 right-0 h-20 opacity-[0.04] pointer-events-none"
                  style={{ background: `linear-gradient(to bottom, ${f.color}, transparent)` }}
                />

                <div className="relative flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: f.color, boxShadow: `0 0 8px ${f.color}60` }} />
                    <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{f.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {f.hot && (
                      <span className="flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                        style={{ background: 'rgba(255, 69, 58, 0.12)', color: '#FF453A', borderRadius: 6 }}>
                        <Flame size={10} /> Hot
                      </span>
                    )}
                    {f.engagement > 0 && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <TrendingUp size={11} /> {formatEngagement(f.engagement)}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-base mb-2.5 leading-snug">{f.title}</h3>

                <p className="text-sm flex-1 leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                  {f.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {f.sources.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        background: 'var(--surface)',
                        borderRadius: 8,
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
