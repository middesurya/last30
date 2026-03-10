import { useEffect, useRef } from 'react';
import { animate } from 'motion';
import { useSectionInView } from './SectionContext';

export default function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const sectionInView = useSectionInView();

  useEffect(() => {
    if (!sectionInView || !ref.current || value === 0) return;

    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [sectionInView, value, decimals, suffix, prefix]);

  return <span ref={ref}>{prefix}{(0).toFixed(decimals)}{suffix}</span>;
}
