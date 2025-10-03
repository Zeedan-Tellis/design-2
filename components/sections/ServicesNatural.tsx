'use client';

import { useState } from 'react';
import IsotopeMasonry from '@/components/ui/IsotopeMasonry';
import HeadingSection from "./HeadingSection";

const serviceItems = [
  {
    id: 1,
    title: "Hot Stones Therapy",
    description: "SPA & Massage Therapy",
    image: "/images/serv-20.jpg",
    filter: "spa massage",
    hasButton: true
  },
  {
    id: 2,
    title: "Relaxing Massage",
    description: "SPA & Wellness",
    image: "/images/serv-13.jpg",
    filter: "spa",
    hasButton: false
  },
  {
    id: 3,
    title: "Supreme Skincare",
    description: "Aroma & Skin Care",
    image: "/images/serv-21.jpg",
    filter: "aroma",
    hasButton: true
  },
  {
    id: 4,
    title: "Herbal Care",
    description: "SPA & Aromatherapy",
    image: "/images/serv-16.jpg",
    filter: "spa",
    hasButton: false
  }
];

const filterButtons = [
  { id: "all", label: "All Services", filter: "*" },
  { id: "spa", label: "SPA Treatments", filter: ".spa" },
  { id: "massage", label: "Massage", filter: ".massage" },
  { id: "aroma", label: "Aromatherapy", filter: ".aroma" }
];

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function ServicesNatural({ watermark, title, description }: HeadingSectionProps) {
  const [activeFilter, setActiveFilter] = useState("*");

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  const filteredItems = activeFilter === "*"
    ? serviceItems
    : serviceItems.filter(item => item.filter.includes(activeFilter.replace('.', '')));

  return (
    <section id="services-16" className="bg-color-01 pb-80 services-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">

              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Experience</h2>

              {/* Title */}
              <h3 className="h3-xl txt-color-01">Feel Natural, Be Natural</h3>

              {/* Text */}
              <p className="p-lg txt-color-05">Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
                 primis libero tempus, blandit a cursus varius at magna tempor
              </p>

            </div>
          </div>
        </div>

        {/* SERVICES FILTERING BUTTONS */}
        <div className="row mt-10">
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

        <div className="row">
          <div className="col-md-12 gallery-items-list">
            <IsotopeMasonry
              className="masonry-wrap grid-loaded"
              filter={activeFilter}
              itemSelector=".masonry-item"
            >
              {serviceItems.map((item) => (
                <div
                  key={item.id}
                  className={`masonry-item ${item.filter}`}
                >
                  <div className="hover-overlay">

                    {/* Image */}
                    <img className="img-fluid" src={item.image} alt="service-image" />
                    <div className="sbox-16-overlay"></div>

                    {/* Image Description */}
                    <div className="sbox-16-img-meta white-color">
                      <div className="sbox-16-txt">
                        <h5 className="h5-md">{item.title}</h5>
                        <p className="p-lg">{item.description}</p>
                        {item.hasButton && (
                          <a href="service-details.html" className="btn btn-color-02 tra-white-hover">Find Out More</a>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </IsotopeMasonry>
          </div>
        </div>
      </div>	   {/* End container */}
    </section>
  )
}
