import { createContext, useContext } from 'react';

// Default true so components outside SectionWrapper (e.g. Hero) animate immediately
export const SectionContext = createContext(true);
export const useSectionInView = () => useContext(SectionContext);
