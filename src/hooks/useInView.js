import { useState, useEffect, useRef, useCallback } from 'react';

export function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  const check = useCallback(() => {
    const el = ref.current;
    if (!el || inView) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setInView(true);
    }
  }, [inView]);

  useEffect(() => {
    // Check immediately on mount
    check();

    // Also check on scroll and resize
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [check]);

  return [ref, inView];
}
