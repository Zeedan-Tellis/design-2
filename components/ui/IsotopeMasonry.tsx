'use client';

import { useEffect, useRef, ReactNode } from 'react';

interface Isotope {
  destroy: () => void;
  arrange: (options: { filter: string }) => void;
}

interface IsotopeMasonryProps {
  children: ReactNode;
  itemSelector?: string;
  filter?: string;
  className?: string;
}

export default function IsotopeMasonry({ 
  children, 
  itemSelector = '.masonry-item', 
  filter = '*',
  className = ''
}: IsotopeMasonryProps) {
  const masonryRef = useRef<HTMLDivElement>(null);
  const isotopeInstance = useRef<Isotope | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && masonryRef.current) {
      const initIsotope = async () => {
        try {
          const IsotopeModule = await import('isotope-layout');
          // Destroy existing instance if it exists
          if (isotopeInstance.current) {
            isotopeInstance.current.destroy();
          }
          // Create new instance
          isotopeInstance.current = new IsotopeModule.default(masonryRef.current!, {
            itemSelector: itemSelector,
            layoutMode: 'masonry',
            masonry: {
              columnWidth: '.masonry-item',
              gutter: 0
            },
            percentPosition: true,
            transitionDuration: '0.7s',
            filter: filter
          });
        } catch (error) {
          console.error('Failed to initialize Isotope:', error);
        }
      };

      initIsotope();
    }

    // Cleanup function
    return () => {
      if (isotopeInstance.current) {
        isotopeInstance.current.destroy();
        isotopeInstance.current = null;
      }
    };
  }, [itemSelector, filter]);

  // Update filter when prop changes
  useEffect(() => {
    if (isotopeInstance.current) {
      isotopeInstance.current.arrange({ filter });
    }
  }, [filter]);

  return (
    <div ref={masonryRef} className={className}>
      {children}
    </div>
  );
}