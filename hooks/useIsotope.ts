'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Isotope to avoid SSR issues
const Isotope = dynamic(() => import('isotope-layout'), { ssr: false });

interface UseIsotopeProps {
  filter?: string;
}

export const useIsotope = ({ filter = '*' }: UseIsotopeProps = {}) => {
  const [isotope, setIsotope] = useState<any>(null);
  const isotopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && isotopeRef.current) {
      // Dynamically import Isotope
      import('isotope-layout').then((IsotopeModule) => {
        const iso = new IsotopeModule.default(isotopeRef.current, {
          itemSelector: '.masonry-item',
          layoutMode: 'masonry',
          masonry: {
            columnWidth: '.masonry-item',
            gutter: 0
          },
          filter: filter,
          percentPosition: true,
          transitionDuration: '0.4s'
        });
        setIsotope(iso);
      });
    }

    return () => {
      if (isotope) {
        isotope.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (isotope) {
      isotope.arrange({ filter: filter });
    }
  }, [filter, isotope]);

  return { isotope, isotopeRef };
};