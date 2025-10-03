'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';

const brandLogos = [
  { id: 1, name: 'Brand 1', image: '/images/brand-1.png' },
  { id: 2, name: 'Brand 2', image: '/images/brand-2.png' },
  { id: 3, name: 'Brand 3', image: '/images/brand-3.png' },
  { id: 4, name: 'Brand 4', image: '/images/brand-4.png' },
  { id: 5, name: 'Brand 5', image: '/images/brand-5.png' },
  { id: 6, name: 'Brand 6', image: '/images/brand-6.png' },
  { id: 7, name: 'Brand 7', image: '/images/brand-7.png' },
  { id: 8, name: 'Brand 8', image: '/images/brand-8.png' },
  { id: 9, name: 'Brand 9', image: '/images/brand-9.png' },
];

export default function BrandsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
    loop: true,
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 0px)': { slidesToScroll: 1 },
      '(min-width: 550px)': { slidesToScroll: 1 },
      '(min-width: 768px)': { slidesToScroll: 1 },
      '(min-width: 991px)': { slidesToScroll: 1 },
      '(min-width: 1000px)': { slidesToScroll: 1 },
    },
  });
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (emblaApi) {
      setScrollSnaps(emblaApi.scrollSnapList());

      const onSelect = () => {
        setCurrentIndex(emblaApi.selectedScrollSnap());
      };

      emblaApi.on('select', onSelect);

      // Auto-play functionality
      autoplayRef.current = setInterval(() => {
        if (emblaApi) {
          emblaApi.scrollNext();
        }
      }, 4000);

      return () => {
        if (autoplayRef.current) {
          clearInterval(autoplayRef.current);
        }
        emblaApi.off('select', onSelect);
      };
    }
  }, [emblaApi]);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  const scrollTo = (index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  };

  return (
    <section id="brands-1" className="py-16 bg-[#f7f4f0]">
      <div className="container mx-auto">
        

        {/* Brands Carousel */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {brandLogos.map((brand) => (
                <div
                  key={brand.id}
                  className="flex-[0_0_100%] md:flex-[0_0_33.333%] lg:flex-[0_0_25%] xl:flex-[0_0_20%] px-4"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 1 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5,}}
                    className="brand-logo flex items-center justify-center h-auto   hover:shadow-md transition-shadow duration-300 grayscale hover:grayscale-0"
                  >
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          
          
        </div>

        
      </div>
    </section>
  );
}