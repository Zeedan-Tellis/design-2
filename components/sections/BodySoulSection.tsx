'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import HeadingSection from './HeadingSection';

const services = [
  {
    id: 's13-1',
    title: 'Massage Therapy',
    description:
      'Aliquam augue suscipit luctus and neque purus ipsum at neque dolor primis libero tempus blandit',
    backgroundImage: '/images/s13-1.png',
  },
  {
    id: 's13-2',
    title: 'Skin Care',
    description:
      'Aliquam augue suscipit luctus and neque purus ipsum at neque dolor primis libero tempus blandit',
    backgroundImage: '/images/s13-2.png',
  },
  {
    id: 's13-3',
    title: 'Body Treatments',
    description:
      'Aliquam augue suscipit luctus and neque purus ipsum at neque dolor primis libero tempus blandit',
    backgroundImage: '/images/s13-3.png',
  },
  {
    id: 's13-4',
    title: 'Waxing',
    description:
      'Aliquam augue suscipit luctus and neque purus ipsum at neque dolor primis libero tempus blandit',
    backgroundImage: '/images/s13-4.png',
  },
];

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function BodySoulSection({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section
      id="services-13"
      className="bg-color-01 wide-80 services-section division"
    >
      <div className="container">
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

        {/* SERVICES-13 WRAPPER */}
        <div className="sbox-13-wrapper">
          <div className="row">
            {services.map((service, index) => (
              <div key={service.id} className="col-md-6">
                <motion.div
                  id={service.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  viewport={{ once: true }}
                  className="sbox-13 no-repeat bg-cover bg-color-02"
                >
                  <div className="sbox-13-txt">
                    {/* Title */}
                    <h5 className="h5-xl txt-color-01">{service.title}</h5>

                    {/* Text */}
                    <p className="txt-color-05">{service.description}</p>

                    {/* Button */}
                    <a href="#" className="btn btn-color-02 tra-02-hover">Read More</a>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}