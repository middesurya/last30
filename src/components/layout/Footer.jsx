export default function Footer() {
  return (
    <footer className="py-16 px-6 text-center" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
        Powered by{' '}
        <a
          href="https://github.com/mvanhorn/last30days-skill"
          target="_blank"
          rel="noopener noreferrer"
          className="no-underline font-semibold gradient-text"
        >
          mvanhorn/last30days-skill
        </a>
        {' '}&middot; 3,700+ stars
      </p>
      <p className="text-xs font-mono tracking-wide" style={{ color: 'var(--text-muted)', opacity: 0.7 }}>
        Auto-refresh every 30 min &middot; 8 sources &middot; 16 topics &middot; Polymarket odds
      </p>
    </footer>
  );
}
