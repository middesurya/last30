import { useReadme } from './hooks/useReadme';
import { FALLBACK_DATA } from './lib/constants';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Findings from './components/sections/Findings';
import Predictions from './components/sections/Predictions';
import SourcesGrid from './components/sections/SourcesGrid';
import HowItWorks from './components/sections/HowItWorks';
import PerformanceMetrics from './components/sections/PerformanceMetrics';
import QualityChart from './components/sections/QualityChart';
import ScoringAlgorithm from './components/sections/ScoringAlgorithm';
import UsageCLI from './components/sections/UsageCLI';

export default function App() {
  const { data: raw } = useReadme();
  const data = { ...FALLBACK_DATA, ...raw };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <main>
        <Hero meta={data.meta} />
        <Findings findings={data.findings} />
        <Predictions predictions={data.predictions} />
        <SourcesGrid sources={data.sources} />
        <HowItWorks />
        <PerformanceMetrics performance={data.performance} />
        <QualityChart quality={data.quality} />
        <ScoringAlgorithm scoring={data.scoring} />
        <UsageCLI flags={data.flags} />
      </main>
      <Footer />
    </div>
  );
}
