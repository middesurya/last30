import { motion } from 'motion/react';
import { Search, Filter, Zap, FileText } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';

const PHASE_1 = [
  { icon: Search, label: 'Broad Discovery', desc: 'Query all 8 sources simultaneously' },
  { icon: Filter, label: 'Relevance Filter', desc: 'Score and rank by topic match' },
];

const PHASE_2 = [
  { icon: Zap, label: 'Entity Extraction', desc: 'Identify key people, orgs, events' },
  { icon: FileText, label: 'Deep Dive', desc: 'Targeted follow-ups on top entities' },
];

function PhaseCard({ phase, steps, color }) {
  return (
    <GlassCard hover={false} className="flex-1">
      <div className="flex items-center gap-3 mb-6">
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: color }}
        >
          {phase}
        </span>
        <h3 className="text-lg font-semibold">
          {phase === 1 ? 'Broad Discovery' : 'Supplemental Research'}
        </h3>
      </div>

      <div className="space-y-4">
        {steps.map((step) => (
          <div key={step.label} className="flex items-start gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: 'var(--surface)' }}
            >
              <step.icon size={16} style={{ color }} />
            </div>
            <div>
              <p className="font-medium text-sm">{step.label}</p>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export default function HowItWorks() {
  return (
    <SectionWrapper id="pipeline">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Architecture</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          The Pipeline
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Two-phase research: broad discovery across all sources, then targeted deep dives on what matters.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        <PhaseCard phase={1} steps={PHASE_1} color="#0A84FF" />

        <div className="flex items-center justify-center md:py-0 py-2">
          <motion.div
            className="text-2xl font-light"
            style={{ color: 'var(--text-muted)' }}
            animate={{ x: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <span className="hidden md:inline">&rarr;</span>
            <span className="md:hidden">&darr;</span>
          </motion.div>
        </div>

        <PhaseCard phase={2} steps={PHASE_2} color="#30D158" />
      </div>

      <motion.div
        className="mt-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, type: 'spring', duration: 0.5 }}
      >
        <GlassCard hover={false} className="inline-flex items-center gap-3 px-6 py-3">
          <span className="w-2 h-2 rounded-full bg-[#30D158]" />
          <span className="font-medium text-sm">Scored & Ranked Output</span>
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Markdown / JSON / HTML</span>
        </GlassCard>
      </motion.div>
    </SectionWrapper>
  );
}
