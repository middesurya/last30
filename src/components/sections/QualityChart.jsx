import { motion } from 'motion/react';
import SectionWrapper from '../ui/SectionWrapper';
import AnimatedCounter from '../ui/AnimatedCounter';
import { useSectionInView } from '../ui/SectionContext';

function QualityBar({ score, color, delay }) {
  const inView = useSectionInView();
  return (
    <div className="h-3 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
      <motion.div
        className="h-full rounded-full"
        style={{
          background: `linear-gradient(90deg, ${color}, ${color}CC)`,
          boxShadow: `0 0 14px -2px ${color}50`,
        }}
        initial={false}
        animate={{ width: inView ? `${(score / 5) * 100}%` : '0%' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: inView ? delay : 0 }}
      />
    </div>
  );
}

export default function QualityChart({ quality }) {
  return (
    <SectionWrapper id="quality">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Evaluation</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          Research Quality
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Blinded human evaluation — groundedness, specificity, coverage, actionability.
        </p>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        {quality.map((q, i) => (
          <div key={q.version} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{q.version}</span>
              <span className="font-bold text-lg">
                <AnimatedCounter value={q.score} decimals={2} suffix=" / 5.0" />
              </span>
            </div>
            <QualityBar score={q.score} color={q.color} delay={i * 0.15} />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
