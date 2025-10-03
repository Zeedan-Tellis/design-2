'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface AboutHeroProps {
  title: string;
  description: string;
  breadcrumb: string;
  /** Optional background image path */
  bgImage?: string;
  /** CSS object-position value, e.g. 'center center', '50% 30%', 'top center' */
  focal?: string;
}

export default function AboutHero({
  title,
  description,
  breadcrumb,
  bgImage = '/images/banner-6.jpg',
  focal = 'center center',
}: AboutHeroProps) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section
      id="about-page"
      className="relative w-full overflow-hidden"
    >
      {/* Fixed section height so the image has a canvas to position within */}
      <div className="relative min-h-[320px] md:min-h-[420px] lg:min-h-[520px]">
        {/* Fallback color while image loads / if it fails */}
        <div className={`absolute inset-0 ${imgOk ? '' : 'bg-neutral-300'}`} />

        {/* Background image (cover + centered by default) */}
        <Image
          src={bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className={`pointer-events-none select-none object-cover ${imgOk ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: focal }}
          onError={() => setImgOk(false)}
          onLoadingComplete={(img) => {
            if (!img.naturalWidth) setImgOk(false);
          }}
        />

        {/* Overlay for text readability */}
        <div className="absolute inset-0" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-16 md:py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="h2-lg text-white text-4xl md:text-5xl mb-6">{title}</h2>
            <p className="p-lg text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
              {description}
            </p>
          </motion.div>

          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mt-8 md:mt-12">
            <ol className="flex justify-center items-center gap-2 text-white">
              <li>
                <a href="/" className="text-white/80 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="text-white/60">/</li>
              <li className="text-white" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
