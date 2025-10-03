'use client'

import { useState } from 'react'
import HeadingSection from './HeadingSection'

const giftCards = [
  {
    title: "Traditional Massage",
    category: "Massage, Spa Services",
    image: "/images/serv-13.jpg",
    price: "$86.00",
    rating: 4.5
  },
  {
    title: "Aromatherapy Facial",
    category: "Herbal Care, Aromatherapy",
    image: "/images/serv-14.jpg",
    price: "$95.00",
    rating: 4.5
  },
  {
    title: "Deep Tissue Massage",
    category: "Massage, Spa Services",
    image: "/images/serv-15.jpg",
    price: "$120.00",
    rating: 5.0
  },
  {
    title: "Oils & Aromatherapy",
    category: "Wellness, Aromatherapy",
    image: "/images/serv-18.jpg",
    price: "$72.00",
    rating: 5.0
  },
  {
    title: "Hot Stone Therapy",
    category: "Massage, Spa Services",
    image: "/images/serv-13.jpg",
    price: "$105.00",
    rating: 4.5
  },
  {
    title: "Body Scrub Treatment",
    category: "Body Treatments",
    image: "/images/serv-14.jpg",
    price: "$88.00",
    rating: 4.0
  },
  {
    title: "Anti-Aging Facial",
    category: "Facial Treatments",
    image: "/images/serv-15.jpg",
    price: "$135.00",
    rating: 5.0
  },
  {
    title: "Reflexology",
    category: "Wellness, Massage",
    image: "/images/serv-18.jpg",
    price: "$75.00",
    rating: 4.5
  },
  {
    title: "Swedish Massage",
    category: "Massage, Spa Services",
    image: "/images/serv-13.jpg",
    price: "$92.00",
    rating: 4.5
  },
  {
    title: "Hydrating Facial",
    category: "Facial Treatments",
    image: "/images/serv-14.jpg",
    price: "$110.00",
    rating: 4.0
  }
]

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0
  const emptyStars = 5 - Math.ceil(rating)

  return (
    <>
      {Array.from({ length: fullStars }, (_, i) => (
        <i key={`full-${i}`} className="fas fa-star"></i>
      ))}
      {hasHalfStar && <i className="fas fa-star-half-alt"></i>}
      {Array.from({ length: emptyStars }, (_, i) => (
        <i key={`empty-${i}`} className="far fa-star"></i>
      ))}
    </>
  )
}

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function GiftCards({ watermark, title, description }: HeadingSectionProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const cardsPerPage = 6

  const totalPages = Math.ceil(giftCards.length / cardsPerPage)
  const startIndex = (currentPage - 1) * cardsPerPage
  const currentCards = giftCards.slice(startIndex, startIndex + cardsPerPage)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <>
      <section id="services-18" className="bg-color-01 wide-60 services-section division">
        <div className="container">

          {/* SECTION TITLE */}
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

          {/* SERVICES-18 WRAPPER */}
          <div className="sbox-18-wrapper">
            <div className="row">
              {currentCards.map((card, index) => (
                <div key={index} className="col-md-6 col-lg-4">
                  <div className="sbox-18 bg-white text-center">

                    {/* Image */}
                    <div className="sbox-10-img">
                      <div className="hover-overlay">
                        <img className="img-fluid" src={card.image} alt="service-image" />
                      </div>
                    </div>

                    {/* Text */}
                    <div className="sbox-18-txt">

                      {/* Title */}
                      <h5 className="h5-sm txt-color-01">{card.title}</h5>

                      {/* Text */}
                      <p className="p-md txt-color-05">{card.category}</p>

                      {/* Rating */}
                      <div className="txt-block-rating">
                        <div className="stars-rating">
                          {renderStars(card.rating)}
                          <span className="txt-color-01">{card.price}</span>
                        </div>
                      </div>

                      {/* Button */}
                      <a href="#" className="btn p-sm btn-tra-01 color-02-hover mt-20">Find Out More</a>

                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>	   {/* End container */}
      </section>

      {/* PAGE PAGINATION */}
      <div className="bg-color-01 page-pagination division">
        <div className="container">
          <div className="row">
            <div className="col-md-12">

              <nav aria-label="Page navigation">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }} tabIndex={currentPage === 1 ? -1 : 0}>
                      <i className="fas fa-angle-left"></i>
                    </a>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                      <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(page); }}>
                        {page} <span className="sr-only">(current)</span>
                      </a>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }}>
                      <i className="fas fa-angle-right"></i>
                    </a>
                  </li>
                </ul>
              </nav>

            </div>
          </div>  {/* End row */}
        </div> {/* End container */}
      </div>	{/* END PAGE PAGINATION */}
    </>
  )
}
