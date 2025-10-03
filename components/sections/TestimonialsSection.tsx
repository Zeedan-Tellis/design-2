'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import HeadingSection from './HeadingSection'

const testimonials = [
  {
    name: 'Kelly Walke',
    title: 'Housewife',
    avatar: '/images/review-author-1.jpg',
    text: 'Sagittis congue etiam sapien sem accumsan suscipit egestas lobortis magna, porttitor sodales vitae aenean mauris tempor risus lectus',
  },
  {
    name: 'Linda Ferell',
    title: 'Designer',
    avatar: '/images/review-author-2.jpg',
    text: 'Sapien sem accumsan vitae purus diam integer congue magna undo. Magna, sodales vitae aenean mauris tempor risus lectus aenean magna ipsum vitae purus vitae',
  },
  {
    name: 'Evelyn Martinez',
    title: 'Journalist',
    avatar: '/images/review-author-3.jpg',
    text: 'Etiam sapien sem accumsan sagittis congue. Suscipit egestas at lobortis magna, porttitor sodales vitae aenean mauris tempor risus lectus aenean diam aenean mauris',
  },
  {
    name: 'Laura Merino',
    title: 'Fashion Designer',
    avatar: '/images/review-author-4.jpg',
    text: 'Egestas egestas magna ipsum vitae purus efficitur ipsum primis in cubilia laoreet augue congue. An egestas lobortis magna, sodales vitae',
  },
  {
    name: 'Elizabeth Ross',
    title: 'Biologist',
    avatar: '/images/review-author-5.jpg',
    text: 'An orci nullam tempor sapien, eget orci gravida donec enim ipsum porta justo integer and odio velna auctor. Egestas magna ipsum vitae purus ipsum primis in laoreet augue',
  },
  {
    name: 'Carmen M. Garcia',
    title: 'Graphic Designer',
    avatar: '/images/review-author-6.jpg',
    text: 'Mauris donec ociis et magnis sapien an etiam sapien sem sagittis congue augue. An orci nullam tempor sapien, eget orci gravida donec porta',
  },
  {
    name: 'Penelopa M.',
    title: 'Manager',
    avatar: '/images/review-author-7.jpg',
    text: 'At sagittis congue augue egestas egestas magna ipsum vitae purus ipsum primis in cubilia laoreet augue diam ociis nullam tempor',
  },
]

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function TestimonialsSection({ watermark, title, description }: HeadingSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    skipSnaps: false,
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    emblaApi.on('select', onSelect)
    onSelect()

    // Auto-play
    const autoplay = setInterval(() => {
      if (emblaApi) {
        emblaApi.scrollNext()
      }
    }, 4500)

    return () => {
      clearInterval(autoplay)
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  const scrollTo = (index: number) => {
    emblaApi?.scrollTo(index)
  }

  return (
     <section id="testimonials" className="bg-color-01 pb-100 reviews-section division">
      <div className="container mb-20">
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

        {/* TESTIMONIALS CONTENT */}
        <div className="row">
          <div className="col-md-12">
            <div className="reviews-wrapper">
              <div className="embla" ref={emblaRef}>
                <div className="embla__container">
                  {testimonials.map((t, index) => (
                    <div className="embla__slide" key={index}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="review-1"
                      >
                        {/* Testimonial Author Avatar - FIXED */}
                        <div className="testimonial-avatar">
                          <Image
                            src={t.avatar}
                            alt="testimonial-avatar"
                            width={100}
                            height={100}
                            style={{ 
                              width: '100%', 
                              height: '100%', 
                              objectFit: 'cover' 
                            }}
                          />
                        </div>

                        {/* Testimonial Author */}
                        <div className="author-data txt-color-01">
                          <h6 className="h6-sm">{t.name}</h6>
                          <p>{t.title}</p>
                        </div>

                        {/* Testimonial Text */}
                        <div className="review-1-txt txt-color-05">
                          <p>&ldquo;{t.text}&rdquo;</p>
                        </div>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Custom Dots Navigation */}
              <div className="owl-dots">
                {scrollSnaps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className={`owl-dot ${index === selectedIndex ? 'active' : ''}`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}