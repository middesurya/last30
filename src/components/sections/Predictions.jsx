import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { useSectionInView } from '../ui/SectionContext';

function PredictionRow({ label, odds, color, delay }) {
  const inView = useSectionInView();
  return (
    <motion.div
      className="space-y-2.5"
      initial={false}
      animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -20 }}
      transition={{ duration: 0.5, delay: inView ? delay : 0 }}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-sm font-bold font-mono" style={{ color }}>{odds}%</span>
      </div>
      <div className="h-3 rounded-full overflow-hidden relative" style={{ background: 'var(--surface)' }}>
        <motion.div
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}CC)`,
            boxShadow: `0 0 16px -2px ${color}50`,
          }}
          initial={false}
          animate={{ width: inView ? `${odds}%` : '0%' }}
          transition={{ duration: 1, delay: inView ? delay + 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Predictions({ predictions }) {
  return (
    <SectionWrapper id="predictions">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Polymarket</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          Where the Money Bets
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Polymarket prediction odds — real money, real conviction.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-6">
        {predictions.map((p, i) => (
          <PredictionRow key={p.label} label={p.label} odds={p.odds} color={p.color} delay={i * 0.08} />
        ))}
      </div>

      <p className="text-center mt-10 text-xs font-mono tracking-wide" style={{ color: 'var(--text-muted)' }}>
        Source: Polymarket &middot; Odds reflect real-money trading volume and liquidity
      </p>
    </SectionWrapper>
  );
}
