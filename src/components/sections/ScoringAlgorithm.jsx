import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import { useSectionInView } from '../ui/SectionContext';

function StackedSegment({ weight, total, color, delay }) {
  const inView = useSectionInView();
  return (
    <motion.div
      className="h-full flex items-center justify-center relative"
      style={{ background: color }}
      initial={false}
      animate={{ width: inView ? `${(weight / total) * 100}%` : '0%' }}
      transition={{ duration: 0.8, delay: inView ? delay : 0, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <span className="text-xs font-bold text-white whitespace-nowrap px-1">
        {weight}%
      </span>
    </motion.div>
  );
}

export default function ScoringAlgorithm({ scoring }) {
  const total = scoring.reduce((sum, f) => sum + f.weight, 0);

  return (
    <SectionWrapper id="scoring">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Algorithm</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          How Content Gets Ranked
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Polymarket-inspired 5-factor weighted scoring across all sources.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Stacked bar */}
        <div className="h-12 rounded-2xl overflow-hidden flex mb-8">
          {scoring.map((factor, i) => (
            <StackedSegment key={factor.name} weight={factor.weight} total={total} color={factor.color} delay={i * 0.1} />
          ))}
        </div>

        {/* Factor list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {scoring.map((factor) => (
            <div key={factor.name} className="flex items-start gap-3">
              <span
                className="w-3 h-3 rounded-full shrink-0 mt-1.5"
                style={{ background: factor.color }}
              />
              <div>
                <p className="font-medium text-sm">
                  {factor.name} <span style={{ color: 'var(--text-muted)' }}>({factor.weight}%)</span>
                </p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{factor.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Reddit formula */}
        <div className="mt-10 glass p-5">
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
            Reddit Engagement Formula
          </p>
          <code className="text-sm font-mono" style={{ color: 'var(--color-apple-blue)' }}>
            score = (upvotes * 1.0 + comments * 2.5) * recency_decay(days)
          </code>
        </div>
      </div>
    </SectionWrapper>
  );
}
