'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import HeadingSection from './HeadingSection';

type GiftCard = {
  id: string;
  title: string;
  discount: string;
  bgColor: string;       // e.g. 'bg-white' | 'bg-rose-300' | 'bg-rose-50'
  textColor: string;     // e.g. 'text-slate-700' | 'text-white'
  discountColor: string; // e.g. 'text-rose-500' | 'text-white'
  href?: string;
};

const giftCards: GiftCard[] = [
  {
    id: 'a8-1',
    title: 'Combination Massage',
    discount: '-25%',
    bgColor: 'bg-white',
    textColor: 'text-slate-700',
    discountColor: 'text-[#bd857c]',
    href: '/gift-cards',
  },
  {
    id: 'a8-2',
    title: 'Deep Tissue Massage',
    discount: '-30%',
    bgColor: 'bg-[#bd857c]',
    textColor: 'text-white',
    discountColor: 'text-white',
    href: '/gift-cards',
  },
  {
    id: 'a8-3',
    title: 'Aromatherapy Facial',
    discount: '-12%',
    bgColor: 'bg-white',
    textColor: 'text-slate-700',
    discountColor: 'text-[#bd857c]',
    href: '/gift-cards',
  },
];

export default function GiftSection() {
  return (
    <section id="about-8" className="relative overflow-hidden">
      <div className="pt-20">
        <HeadingSection
          watermark="Gift Cards"
          title="Experience Life With Color"
          description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        />
      </div>
      {/* Background image (correct one) */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/bg-01.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* light tint like the reference */}
        <div className="absolute inset-0" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-20">
        {/* CIRCULAR DEAL CARDS (no headings as requested earlier) */}
        <div className="max-w-5xl mx-auto flex flex-row md:flex-row items-center justify-center gap-8 md:gap-10">
          {giftCards.map((card, index) => {
            const ringClass =
              card.bgColor.includes('white') ? 'ring-1 ring-slate-200' : '';
            return (
              <motion.a
                key={card.id}
                href={card.href ?? '/gift-cards'}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="block"
                aria-label={`${card.title} ${card.discount} gift card`}
              >
                <div
                  className={[
                    'relative rounded-full shadow-md hover:shadow-lg transition-all',
                    'size-64 md:size-72',
                    'flex items-center justify-center text-center px-6',
                    card.bgColor,
                    ringClass,
                  ].join(' ')}
                >
                  <div>
                    <h5
                      className={[
                        'font-semibold leading-tight',
                        'text-base md:text-lg',
                        card.textColor,
                      ].join(' ')}
                    >
                      {card.title}
                    </h5>
                    <div
                      className={[
                        'mt-4 font-extrabold',
                        'text-3xl md:text-4xl',
                        card.discountColor,
                      ].join(' ')}
                    >
                      {card.discount}
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Decorative stones image fixed to bottom-right like the reference */}
      <div className="pointer-events-none select-none absolute -bottom-18 right-4 md:right-8 z-0">
        <Image
          src="/images/ab-img-01.png"
          alt=""
          width={360}
          height={240}
          className="w-40 sm:w-56 md:w-72 h-auto object-contain"
          priority
        />
      </div>
    </section>
  );
}
