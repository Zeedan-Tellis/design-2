'use client';

import { motion } from 'framer-motion';

export default function PromoBanner() {
  return (
    <section
      id="banner-5"
      className="relative bg-cover bg-center bg-no-repeat banner-section division py-20"
      style={{
        backgroundImage: "url('/images/banner-1.jpg')"
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex">
          {/* TEXT BLOCK */}
          <div className="col-lg-6 offset-lg-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="banner-5-txt text-left ml-50"
            >
              {/* Title */}
              <h2 className="h2-xl txt-color-05 text-5xl font-limelight text-white mb-2">50% Off</h2>
              <h3 className="h3-xs txt-color-01 text-5xl text-white font-limelight mb-6">Aroma and Jet <br/> Hydrotherapy!</h3>

              {/* Text */}
              <p className=" txt-color-05 text-white/90 mb-8 max-w-2xl text-lg">
                Porta semper lacus cursus, feugiat primis ultrice ligula risus auctor an tempus 
                feugiat dolor undo lacinia cubilia curae
              </p>

              {/* Button */}
              <a 
                href="/booking" 
                className="btn btn-md text-white font-bold bg-[#efa494] hover:bg-transparent border-2 border-[#efa494] hover:border-white transition-all duration-400 py-3 px-8 rounded  inline-block font-inter"
              >
                Find More
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}