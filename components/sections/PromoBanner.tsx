'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function PromoBanner() {
  return (
    <section
      id="banner-2"
      className="bg-center bg-cover .custom-bg-responsive wide-100 division"
    >
      <div className="container">
        <div className="row">
          {/* BANNER TEXT */}
          <div className="col-md-6 col-lg-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="banner-2-txt white-color"
            >
              {/* Title */}	
              <h2>50% OFF</h2>
              <h3 className="h3-sm">Aroma and Jet Hydrotherapy!</h3>

              {/* Text */}
              <p className="p-md">
                Porta semper lacus cursus, feugiat primis ultrice ligula risus auctor an tempus 
                feugiat dolor undo lacinia cubilia curae
              </p>

              {/* Button */}
              <Link
                href="/booking" 
                className="btn btn-md btn-color-02 tra-white-hover"
              >
                Find Out More
              </Link>
            </motion.div>
          </div>	{/* END BANNER TEXT */}
        </div>    {/* End row */}	
      </div>	   {/* End container */}	
    </section>
  );
}