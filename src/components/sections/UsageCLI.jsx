import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Terminal } from 'lucide-react';
/* motion still used by CopyButton */
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';

const EXAMPLE_COMMANDS = [
  'last30days --topic "Claude Code" --deep',
  'last30days -t "AI Safety" -s reddit,hn,youtube -o json',
  'last30days --topic "Vibe Coding" --days 14 --threads 50',
];

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <motion.button
      onClick={handleCopy}
      className="p-1.5 rounded-md cursor-pointer border-0"
      style={{ background: 'transparent', color: 'var(--text-muted)' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Copy command"
    >
      {copied ? <Check size={14} style={{ color: '#30D158' }} /> : <Copy size={14} />}
    </motion.button>
  );
}

export default function UsageCLI({ flags }) {
  return (
    <SectionWrapper id="usage">
      <div className="text-center mb-14">
        <span className="section-label mb-3 block">Get Started</span>
        <h2 className="font-extrabold mb-4" style={{ fontSize: 'clamp(28px, 5vw, 44px)' }}>
          Run Your Own Research
        </h2>
        <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Install the skill, pick a topic, get grounded findings in under 80 seconds.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Syntax block */}
        <GlassCard hover={false}>
          <div className="flex items-center gap-2 mb-4">
            <Terminal size={16} style={{ color: 'var(--color-apple-blue)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>Basic Syntax</span>
          </div>
          <div className="code-block">
            <span style={{ color: '#30D158' }}>$</span> last30days --topic &lt;topic&gt; [options]
          </div>
        </GlassCard>

        {/* Flags table */}
        <GlassCard hover={false}>
          <h3 className="font-semibold mb-4">Flags</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
              <thead>
                <tr style={{ color: 'var(--text-muted)' }}>
                  <th className="text-left pb-3 font-medium">Flag</th>
                  <th className="text-left pb-3 font-medium hidden sm:table-cell">Alias</th>
                  <th className="text-left pb-3 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {flags.map((flag, i) => (
                  <tr
                    key={flag.flag}
                    style={{ borderTop: i > 0 ? '1px solid var(--border)' : undefined }}
                  >
                    <td className="py-3 font-mono text-xs" style={{ color: 'var(--color-apple-blue)' }}>
                      {flag.flag}
                    </td>
                    <td className="py-3 font-mono text-xs hidden sm:table-cell" style={{ color: 'var(--text-muted)' }}>
                      {flag.alias || '-'}
                    </td>
                    <td className="py-3" style={{ color: 'var(--text-muted)' }}>
                      {flag.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Example commands */}
        <GlassCard hover={false}>
          <h3 className="font-semibold mb-4">Examples</h3>
          <div className="space-y-3">
            {EXAMPLE_COMMANDS.map((cmd) => (
              <div
                key={cmd}
                className="code-block flex items-center justify-between gap-3"
              >
                <code className="text-sm overflow-x-auto">
                  <span style={{ color: '#30D158' }}>$</span> {cmd}
                </code>
                <CopyButton text={cmd} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </SectionWrapper>
  );
}
