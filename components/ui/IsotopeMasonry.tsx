'use client';

import { useEffect, useRef, ReactNode } from 'react';

// Properly type Isotope
interface IsotopeOptions {
  itemSelector: string;
  layoutMode: string;
  masonry?: {
    columnWidth?: number | HTMLElement;
    gutter?: number;
  };
  percentPosition?: boolean;
  transitionDuration?: string;
}

interface Isotope {
  destroy: () => void;
  arrange: (options: { filter: string }) => void;
  layout: () => void;
}

// Constructor type
interface IsotopeConstructor {
  new (element: HTMLElement, options: IsotopeOptions): Isotope;
}

interface IsotopeMasonryProps {
  children: ReactNode;
  itemSelector?: string;
  filter?: string;
  className?: string;
  columnWidth?: number | string; // string = selector
  gutter?: number;
}

export default function IsotopeMasonry({ 
  children, 
  itemSelector = '.masonry-item', 
  filter = '*',
  className = '',
  columnWidth,
  gutter = 0
}: IsotopeMasonryProps) {
  const masonryRef = useRef<HTMLDivElement>(null);
  const isotopeInstance = useRef<Isotope | null>(null);

  // Initialize Isotope once
  useEffect(() => {
    if (typeof window === 'undefined' || !masonryRef.current) return;

    const initIsotope = async () => {
      try {
        const [IsotopeModule, imagesLoaded] = await Promise.all([
          import('isotope-layout'),
          import('imagesloaded')
        ]);

        // Wait for images to load
        imagesLoaded.default(masonryRef.current!, () => {
          if (isotopeInstance.current) {
            isotopeInstance.current.destroy();
          }

          // Resolve column width
          let colWidth: number | HTMLElement | undefined = undefined;
          
          if (typeof columnWidth === 'number') {
            colWidth = columnWidth;
          } else if (typeof columnWidth === 'string') {
            const elem = masonryRef.current!.querySelector(columnWidth) as HTMLElement;
            if (elem) {
              colWidth = elem;
            }
          }

          const IsotopeClass = IsotopeModule.default as unknown as IsotopeConstructor;

          isotopeInstance.current = new IsotopeClass(masonryRef.current!, {
            itemSelector: itemSelector,
            layoutMode: 'masonry',
            masonry: {
              columnWidth: colWidth, // ✅ Now correctly typed
              gutter: gutter
            },
            percentPosition: true,
            transitionDuration: '0.7s'
          });

          // Apply initial filter
          if (filter !== '*') {
            isotopeInstance.current.arrange({ filter });
          }
        });
      } catch (error) {
        console.error('Failed to initialize Isotope:', error);
      }
    };

    const timer = setTimeout(initIsotope, 100);

    return () => {
      clearTimeout(timer);
      if (isotopeInstance.current) {
        isotopeInstance.current.destroy();
        isotopeInstance.current = null;
      }
    };
  }, [itemSelector, columnWidth, gutter]);

  // Handle filter changes without destroying instance
  useEffect(() => {
    if (isotopeInstance.current) {
      isotopeInstance.current.arrange({ filter });
    }
  }, [filter]);

  // Re-layout when children change
  useEffect(() => {
    if (isotopeInstance.current) {
      setTimeout(() => {
        isotopeInstance.current?.layout();
      }, 50);
    }
  }, [children]);

  return (
    <div ref={masonryRef} className={className}>
      {children}
    </div>
  );
}