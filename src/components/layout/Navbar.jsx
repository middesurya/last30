import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Github, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

const NAV_LINKS = [
  { label: 'Findings', href: '#findings' },
  { label: 'Predictions', href: '#predictions' },
  { label: 'Sources', href: '#sources' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Try It', href: '#usage' },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 no-underline" style={{ color: 'var(--text-primary)' }}>
          <span className="text-lg font-bold font-display tracking-tight">
            <span className="gradient-text">/last30</span><span style={{ color: 'var(--text-muted)' }}>days</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm no-underline transition-colors duration-200"
              style={{ color: 'var(--text-muted)', fontWeight: 500 }}
              onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={toggle}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer border-0"
            style={{ background: 'var(--surface)', color: 'var(--text-primary)' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>

          <motion.a
            href="https://github.com/mvanhorn/last30days-skill"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full flex items-center justify-center no-underline"
            style={{ background: 'var(--surface)', color: 'var(--text-primary)' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="GitHub"
          >
            <Github size={15} />
          </motion.a>

          <motion.button
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center cursor-pointer border-0"
            style={{ background: 'var(--surface)', color: 'var(--text-primary)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={15} /> : <Menu size={15} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden"
            style={{ background: 'var(--glass-bg)', borderTop: '1px solid var(--glass-border)' }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm no-underline py-2.5 font-medium"
                  style={{ color: 'var(--text-muted)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
