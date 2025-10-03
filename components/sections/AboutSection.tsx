'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutSection() {
  // Services data for services-1 section
  const services = [
    {
      id: 1,
      title: "Aromatherapy",
      description: "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
      image: "/images/serv-01.png"
    },
    {
      id: 2,
      title: "Relax",
      description: "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
      image: "/images/serv-02.png"
    },
    {
      id: 3,
      title: "Massage",
      description: "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
      image: "/images/serv-03.png"
    }
  ];

  // About boxes data for about-3 section
  const aboutBoxes = [
    {
      id: 1,
      title: "Safety Standards",
      description: "Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus",
      icon: "relax-stones"
    },
    {
      id: 2,
      title: "Lifestyle Program",
      description: "Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus",
      icon: "herbal-2"
    },
    {
      id: 3,
      title: "Gift Cards",
      description: "Congue augue egestas magna volutpat dictum suscipit ipsum egestas magna vitae purus",
      icon: "gift"
    }
  ];

  return (
    <>
      {/* SERVICES-1 ============================================= */}
      <section id="services-1" className="bg-color-02 wide-60 services-section division py-20 bg-pink-100">
        <div className="container mx-auto px-4">
          {/* SECTION TITLE */}
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="section-title mb-60 text-center">
                {/* Transparent Header */}
                <h2 className="tra-header txt-color-02 text-7xl md:text-8xl font-limelight text-pink-200 mb-2">Be Natural</h2>

                {/* Title */}
                <h3 className="h3-xl txt-color-01 text-4xl font-limelight text-gray-500 mb-6">Feel Natural, Be Natural</h3>

                {/* Text */}
                <p className="p-lg txt-color-05 text-gray-700 max-w-2xl mx-auto text-lg">
                  Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor 
                  primis libero tempus, blandit a cursus varius at magna tempor
                </p>
              </div>
            </div>
          </div>

          {/* SERVICES-1 WRAPPER */}
          <div className="sbox-1-wrapper">
            <div className="row">
              {services.map((service, index) => (
                <div key={service.id} className="col-md-4 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="sbox-1 bg-white p-8 rounded-lg shadow-lg text-center h-full"
                  >
                    {/* Image */}
                    <Image 
                      className="img-fluid mx-auto mb-6 w-24 h-24 object-contain" 
                      src={service.image} 
                      alt="service-image" 
                      width={96} 
                      height={96} 
                    />

                    {/* Title */}
                    <h5 className="h5-md txt-color-01 text-2xl font-limelight text-gray-500 mb-4">{service.title}</h5>

                    {/* Text */}
                    <p className="txt-color-05 text-gray-700">
                      {service.description}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT-3 ============================================= */}
      <section id="about-3" className="bg-color-01 wide-60 about-section division py-20 bg-pink-50">
        <div className="container mx-auto px-4">
          {/* SECTION TITLE */}
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="section-title mb-60 text-center">
                {/* Transparent Header */}
                <h2 className="tra-header txt-color-02 text-7xl md:text-8xl font-limelight text-pink-200 mb-2">Experience</h2>

                {/* Title */}
                <h3 className="h3-xl txt-color-01 text-4xl font-limelight text-gray-500 mb-6">Body And Soul Together</h3>

                {/* Text */}
                <p className="p-lg txt-color-05 text-gray-700 max-w-2xl mx-auto text-lg">
                  Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor 
                  primis libero tempus, blandit a cursus varius at magna tempor
                </p>
              </div>
            </div>
          </div>

          {/* ABOUT IMAGE */}
          <div className="row mb-16">
            <div className="col-md-12">
              <div className="img-block">
                <Image 
                  className="img-fluid rounded-lg shadow-lg w-full h-auto" 
                  src="/images/image-12.jpg" 
                  alt="about-image" 
                  width={1200} 
                  height={600} 
                />
              </div>
            </div>
          </div>

          {/* ABOUT BOXES WRAPPER */}
          <div className="abox-1-wrapper">
            <div className="row d-flex align-items-center">
              {aboutBoxes.map((box, index) => (
                <div key={box.id} className="col-md-4 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="abox-1"
                  >
                    {/* Icon */}
                    <div className="abox-1-ico ico-75 txt-color-03 text-center mb-6">
                      <div className="w-20 h-20 mx-auto bg-pink-100 rounded-full flex items-center justify-center">
                        <span className="text-3xl text-pink-500">●</span>
                      </div>
                    </div>

                    {/* Text */}
                    <div className="abox-1-txt text-center">
                      <h5 className="h5-xs txt-color-01 text-2xl font-limelight text-gray-500 mb-4">{box.title}</h5>
                      <p className="txt-color-05 text-gray-700">
                        {box.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}