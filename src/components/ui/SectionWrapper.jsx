import { useInView } from '../../hooks/useInView';
import { SectionContext } from './SectionContext';

export default function SectionWrapper({ id, children, className = '' }) {
  const [ref, inView] = useInView();

  return (
    <SectionContext.Provider value={inView}>
      <section
        ref={ref}
        id={id}
        className={`px-6 py-20 max-w-7xl mx-auto section-reveal ${inView ? 'section-visible' : ''} ${className}`}
      >
        {children}
      </section>
    </SectionContext.Provider>
  );
}
