import { motion } from 'motion/react';
import { Clock, Cpu } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';
import { useSectionInView } from '../ui/SectionContext';

function ArcGauge({ time, color }) {
  const inView = useSectionInView();
  const circumference = 2 * Math.PI * 40;
  const target = circumference * (1 - Math.min(time, 100) / 100);

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--surface)" strokeWidth="8" />
      <motion.circle
        cx="50" cy="50" r="40"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={false}
        animate={{ strokeDashoffset: inView ? target : circumference }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
      />
    </svg>
  );
}

export default function PerformanceMetrics({ performance }) {
  return (
    <SectionWrapper id="performance">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Benchmarks</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          How Fast It Runs
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Real research cycles — topic in, grounded findings out, under 80 seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {performance.map((bench) => (
          <GlassCard key={bench.topic} className="text-center">
            <h3 className="font-semibold text-lg mb-6">{bench.topic}</h3>

            <div className="relative w-32 h-32 mx-auto mb-6">
              <ArcGauge time={bench.time} color={bench.color} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold">
                  <AnimatedCounter value={bench.time} decimals={1} suffix="s" />
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-6">
              <div className="flex items-center gap-2">
                <Clock size={14} style={{ color: 'var(--text-muted)' }} />
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  <AnimatedCounter value={bench.time} decimals={1} suffix="s" />
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu size={14} style={{ color: 'var(--text-muted)' }} />
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  <AnimatedCounter value={bench.threads} suffix=" threads" />
                </span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  );
}
