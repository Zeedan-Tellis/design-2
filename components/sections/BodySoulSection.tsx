'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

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

export default function BodySoulSection() {
  return (
    <section
      id="services-13"
      className="wide-80 services-section division mx-32"
    >

        {/* SERVICES-13 WRAPPER */}
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="relative overflow-hidden bg-[#f7f4f0] shadow-md  min-h-[260px] flex items-center"
              >
                {/* TEXT SIDE */}
                <div className="relative z-10 p-8 pr-28 lg:pr-48 max-w-xl">
                  <h5 className="h5-xl txt-color-01 text-3xl font-limelight text-gray-800 mb-4">
                    {service.title}
                  </h5>
                  <p className="txt-color-05 text-gray-600 mb-6">
                    {service.description}
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-[#EFA494] hover:bg-white text-[#ffff] hover:text-[#efa494] border-1 border-[#efa494] px-5 py-2.5 transition-all duration-400"
                  >
                    Read More
                  </motion.button>
                </div>

                {/* IMAGE SIDE (absolute, right-aligned, object-contain) */}
                <div className="pointer-events-none select-none absolute inset-y-0 right-0 w-1/2 md:w-[45%]">
                  <Image
                    src={service.backgroundImage}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 40vw"
                    className="object-contain object-right-bottom"
                    priority={index < 2}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
    </section>
  );
}
