'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'

const testimonials = [
  {
    name: 'Kelly Walke',
    title: 'Housewife',
    avatar: '/images/review-author-1.jpg',
    text:
      'Sagittis congue etiam sapien sem accumsan suscipit egestas lobortis magna, porttitor sodales vitae aenean mauris tempor risus lectus',
  },
  {
    name: 'Linda Ferell',
    title: 'Designer',
    avatar: '/images/review-author-2.jpg',
    text:
      'Sapien sem accumsan vitae purus diam integer congue magna undo. Magna, sodales vitae aenean mauris tempor risus lectus aenean magna ipsum vitae purus vitae',
  },
  {
    name: 'Evelyn Martinez',
    title: 'Journalist',
    avatar: '/images/review-author-3.jpg',
    text:
      'Etiam sapien sem accumsan sagittis congue. Suscipit egestas at lobortis magna, porttitor sodales vitae aenean mauris tempor risus lectus aenean diam aenean mauris',
  },
  {
    name: 'Laura Merino',
    title: 'Fashion Designer',
    avatar: '/images/review-author-4.jpg',
    text:
      'Egestas egestas magna ipsum vitae purus efficitur ipsum primis in cubilia laoreet augue congue. An egestas lobortis magna, sodales vitae',
  },
  {
    name: 'Elizabeth Ross',
    title: 'Biologist',
    avatar: '/images/review-author-5.jpg',
    text:
      'An orci nullam tempor sapien, eget orci gravida donec enim ipsum porta justo integer and odio velna auctor. Egestas magna ipsum vitae purus ipsum primis in laoreet augue',
  },
  {
    name: 'Carmen M. Garcia',
    title: 'Graphic Designer',
    avatar: '/images/review-author-6.jpg',
    text:
      'Mauris donec ociis et magnis sapien an etiam sapien sem sagittis congue augue. An orci nullam tempor sapien, eget orci gravida donec porta',
  },
  {
    name: 'Penelopa M.',
    title: 'Manager',
    avatar: '/images/review-author-7.jpg',
    text:
      'At sagittis congue augue egestas egestas magna ipsum vitae purus ipsum primis in cubilia laoreet augue diam ociis nullam tempor',
  },
]

export default function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
    loop: true,
    slidesToScroll: 1,
  })

  const [currentIndex, setCurrentIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())

    const onSelect = () => setCurrentIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)

    // autoplay
    autoplayRef.current = setInterval(() => {
      emblaApi.scrollNext()
    }, 4500)

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current)
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext()
  const scrollTo = (i: number) => emblaApi?.scrollTo(i)

  return (
    <section id="testimonials" className="py-20 reviews-section mx-32">
      <div className="container mx-auto px-4">
        {/* SECTION TITLE */}
        <div className="max-w-4xl mx-auto text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Transparent Header */}
            <h2 className="absolute inset-x-0 -top-12 md:-top-16 text-6xl md:text-7xl lg:text-8xl font-rouge-script text-[#efa494] opacity-40 pointer-events-none select-none">
              Testimonials
            </h2>

            {/* Title */}
            <h3 className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-limelight text-gray-500 mb-6 leading-tight">
              What Our Clients Say
            </h3>

            {/* Text */}
            <p className="relative z-10 text-lg text-gray-600 font-inter max-w-2xl mx-auto">
              Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
              primis libero tempus, blandit a cursus varius at magna tempor
            </p>
          </motion.div>
        </div>

        {/* TESTIMONIALS CONTENT */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            {/* Make track stretch slides vertically */}
            <div className="flex items-stretch">
              {testimonials.map((t, index) => (
                // Each slide is flex so the card can fill its height
                <div
                  key={index}
                  className="flex px-4 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    // Card fills slide height & equalizes through flex layout
                    className="review-1 bg-white shadow-lg p-6 text-center rounded-md w-full h-full flex flex-col min-h-[280px] md:min-h-[320px]"
                  >
                    {/* Avatar */}
                    <div className="testimonial-avatar mb-4">
                      <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-gray-200">
                        <Image
                          src={t.avatar}
                          alt={t.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                          onLoad={() => emblaApi?.reInit()}
                        />
                      </div>
                    </div>

                    {/* Author */}
                    <div className="author-data text-gray-900 mb-3">
                      <h6 className="text-lg font-semibold font-limelight">{t.name}</h6>
                      <p className="text-sm text-gray-600 font-inter">{t.title}</p>
                    </div>

                    {/* Text */}
                    <div className="review-1-txt text-gray-600 font-inter flex-1">
                      <p className="text-sm leading-relaxed italic">"{t.text}"</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

        
        </div>

        {/* Scroll Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-[#efa494]' : 'bg-gray-300'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
