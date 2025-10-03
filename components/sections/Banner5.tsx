'use client';

import { useState } from 'react';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

const Banner5: React.FC = () => {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="banner-5" className="bg-center bg-cover bg-image banner-section division">
      <div className="container">
        <div className="row d-flex align-items-center">
          {/* TEXT BLOCK */}
          <div className="col-lg-6 offset-lg-3">
            <div className="banner-5-txt text-center">
              
              {/* Title */}
              <h2 className="h2-xl txt-color-05">Get 20% Off</h2>
              <h3 className="h3-xs txt-color-01">For Your First Visit</h3>

              {/* Text */}
              <p className="p-md txt-color-05">
                Porta semper lacus cursus, feugiat primis ultrice ligula risus auctor an tempus 
                feugiat dolor undo lacinia cubilia curae
              </p>

              {/* Button */}
              <Link href="booking.html" className="btn btn-md btn-color-02 color-01-hover">
                Book Now
              </Link>

            </div>
          </div>	{/* END TEXT BLOCK */}

        </div>	  {/* End row */}
      </div>	   {/* End container */}
    </section>	/* END BANNER-5 */
  );
};

export default Banner5;