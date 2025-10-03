'use client';

import { useState } from 'react';
import Image from 'next/image';
import React from 'react';

const Banner5: React.FC = () => {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background image (with fallback) */}
      <div className={`absolute inset-0 ${imgOk ? '' : 'bg-neutral-300'}`} />

      <Image
        src="/images/banner-5.jpg"
        alt=""                 // decorative
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center ${imgOk ? 'opacity-100' : 'opacity-0'}`}
        onError={() => setImgOk(false)}
        onLoadingComplete={(img) => {
          if (!img.naturalWidth) setImgOk(false);
        }}
      />

      {/* Tint overlay */}
      <div className="absolute inset-0" />

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center text-black/40 z-10 py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-semibold mb-4">Get 20% Off</h2>
          <h3 className="text-2xl md:text-5xl font-medium mb-6">For Your First Visit</h3>
          <p className="text-lg md:text-xl mb-8">
            Porta semper lacus cursus, feugiat primis ultrice ligula risus auctor an tempus
            feugiat dolor undo lacinia cubilia curae
          </p>
          <a
            href="/booking"
            className="inline-block bg-[#efa494] hover:bg-red-500/30 text-white font-medium py-3 px-8 transition-all duration-500"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Banner5;
