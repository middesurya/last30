import { MessageCircle, Twitter, Play, Music, Camera, Code, TrendingUp, Globe } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';

const ICON_MAP = {
  MessageCircle, Twitter, Play, Music, Camera, Code, TrendingUp, Globe,
};

export default function SourcesGrid({ sources }) {
  return (
    <SectionWrapper id="sources">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Data Sources</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          Where We Look
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          8 platforms scanned simultaneously. Every finding is cross-referenced and engagement-scored.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {sources.map((source) => {
          const Icon = ICON_MAP[source.icon] || Globe;
          return (
            <GlassCard key={source.name} className="h-full">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${source.gradient}`}
              >
                <Icon size={20} color="white" />
              </div>
              <h3 className="text-base font-semibold mb-1">{source.name}</h3>
              <p className="text-xs mb-3 font-medium" style={{ color: source.color }}>{source.api}</p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {source.description}
              </p>
            </GlassCard>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
