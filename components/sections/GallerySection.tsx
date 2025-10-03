'use client';

import { useState } from 'react';
import IsotopeMasonry from '@/components/IsotopeMasonry';

const galleryItems = [
  {
    id: 1,
    image: "/images/gallery/img-1.jpg",
    title: "Hot Stones Therapy",
    category: "SPA & Massage Therapy",
    filter: "spa massage"
  },
  {
    id: 2,
    image: "/images/gallery/img-9.jpg",
    title: "Relaxing Massage",
    category: "SPA & Wellness",
    filter: "spa"
  },
  {
    id: 3,
    image: "/images/gallery/img-2.jpg",
    title: "Supreme Skincare",
    category: "Aroma & Skin Care",
    filter: "aroma"
  },
  {
    id: 4,
    image: "/images/gallery/img-5.jpg",
    title: "Hot Stones Therapy",
    category: "SPA & Aromatherapy",
    filter: "spa"
  },
  {
    id: 5,
    image: "/images/gallery/img-3.jpg",
    title: "Thai Massage",
    category: "Herbs & Skin Care",
    filter: "massage herbs"
  },
  {
    id: 6,
    image: "/images/gallery/img-4.jpg",
    title: "Relaxing Massage",
    category: "Herbs & Massage Therapy",
    filter: "herbs"
  },
  {
    id: 7,
    image: "/images/gallery/img-10.jpg",
    title: "Facial Spa",
    category: "Herbs & Skin Care",
    filter: "aroma herbs"
  },
  {
    id: 8,
    image: "/images/gallery/img-11.jpg",
    title: "Scrub Massage",
    category: "Aroma & Massage Therapy",
    filter: "aroma"
  },
  {
    id: 9,
    image: "/images/gallery/img-6.jpg",
    title: "Deep Tissue Massage",
    category: "SPA & Massage Therapy",
    filter: "spa massage"
  }
];

const filterButtons = [
  { id: "all", label: "All", filter: "*" },
  { id: "spa", label: "Body Treatments", filter: ".spa" },
  { id: "massage", label: "Massage", filter: ".massage" },
  { id: "aroma", label: "Aroma Therapy", filter: ".aroma" },
  { id: "herbs", label: "Herbs", filter: ".herbs" }
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("*");

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <section id="gallery-1" className="gallery-section bg-color-01 wide-80 division">
      <div className="container">

        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-50 text-center">

              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Our Gallery</h2>

              {/* Title */}
              <h3 className="h3-xl txt-color-01">Beautiful Skin Starts Here</h3>

              {/* Text */}
              <p className="p-lg txt-color-05">Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
                 primis libero tempus, blandit a cursus varius at magna tempor
              </p>

            </div>
          </div>
        </div>

        {/* GALLERY FILTERING BUTTONS */}
        <div className="row">
          <div className="col-md-12 text-center">
            <div className="masonry-filter mb-40">
              {filterButtons.map((button) => (
                <button
                  key={button.id}
                  data-filter={button.filter}
                  className={activeFilter === button.filter ? "is-checked" : ""}
                  onClick={() => handleFilterClick(button.filter)}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* GALLERY IMAGES HOLDER - True Masonry Layout */}
        <div className="row">
          <div className="col-md-12 gallery-items-list">
            <IsotopeMasonry 
              className="masonry-wrap grid-loaded" 
              filter={activeFilter}
              itemSelector=".masonry-item"
            >
              {galleryItems.map((item) => (
                <div
                  key={item.id}
                  className={`masonry-item ${item.filter}`}
                >
                  <div className="hover-overlay">
                    {/* Image */}
                    <img
                      className="img-fluid"
                      src={item.image}
                      alt={item.title}
                    />
                    <div className="item-overlay"></div>
                    
                    {/* Image Description */}
                    <div className="image-description white-color">
                      <div className="image-data">
                        {/* Image Link */}
                        <h5 className="h5-sm">
                          <a className="image-link" href={item.image}>
                            {item.title}
                          </a>
                        </h5>
                        {/* Project Meta */}
                        <p>{item.category}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </IsotopeMasonry>
          </div>
        </div>

      </div>
    </section>
  );
}