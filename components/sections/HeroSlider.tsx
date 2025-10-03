'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    id: 1,
    image: '/images/slider/slide-1.jpg',
    title: 'Beauty & SPA Center',
    text: 'Feugiat primis ligula gravida auctor mauri egestas undo augue viverra tortor in iaculis a placerat eugiat ipsum',
    buttonText: 'Book an Appointment',
    buttonLink: '/booking',
    alignment: 'left'
  },
  {
    id: 2,
    image: '/images/slider/slide-2.jpg',
    title: 'Health & Relaxation',
    text: 'Feugiat primis ligula gravida auctor mauri egestas undo augue viverra tortor in iaculis a placerat eugiat ipsum',
    buttonText: 'Find Out More',
    buttonLink: '#services-10',
    alignment: 'right'
  },
  {
    id: 3,
    image: '/images/slider/slide-3.jpg',
    title: 'Therapy & Treatments',
    text: 'Feugiat primis ligula gravida auctor mauri egestas undo augue viverra tortor in iaculis a placerat eugiat ipsum',
    buttonText: 'Pricing & Packages',
    buttonLink: '#pricing-1',
    alignment: 'right'
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="hero-1" className="hero-section division">
      <div className="slider">
        <div className="slides-container">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide-item ${index === currentSlide ? 'active' : ''}`}
            >
              {/* Background Image */}
              <img
                src={slide.image}
                alt={`slide-background-${slide.id}`}
                className="w-full h-full object-cover"
              />

              {/* Image Caption - exact match to demo-1.html structure */}
              <div className={`caption d-flex align-items-center ${slide.alignment === 'left' ? 'left-align' : 'right-align'}`}>
                <div className="container mx-auto px-4">
                  <div className="flex flex-wrap -mx-4">
                    <div className="w-full lg:w-1/2 px-4">
                      <div className="caption-txt white-color">
                        {/* Title */}
                        <h2>{slide.title}</h2>

                        {/* Text */}
                        <p>{slide.text}</p>

                        {/* Button */}
                        {slide.buttonLink.startsWith('#') ? (
                          <a
                            href={slide.buttonLink}
                            className="btn btn-md btn-color-02 tra-white-hover"
                          >
                            {slide.buttonText}
                          </a>
                        ) : (
                          <Link
                            href={slide.buttonLink}
                            className="btn btn-md btn-color-02 tra-white-hover"
                          >
                            {slide.buttonText}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Slide Indicators */}
          <div className="indicators">
            <div>
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`indicator-item ${index === currentSlide ? 'active' : ''}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}