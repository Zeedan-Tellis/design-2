import React from 'react';
import Link from 'next/link';

const Banner4 = () => {
  return (
    <section id="banner-4" className="bg-center bg-cover banner-section division">
      <div className="container">
        <div className="row">
          {/* BANNER TEXT */}
          <div className="col-lg-10 col-xl-8 offset-lg-1 offset-xl-2">
            <div className="banner-4-txt text-center white-color">
              
              {/* Title */}	
              <h3>Welcome to Spa Magic.</h3> 
              <h3>We Manufacture Beauty</h3>

              {/* Text */}
              <p className="p-lg">
                Donec vel sapien augue integer urna turpis cursus porta, mauris augue at luctus dolor 
                velna auctor congue pretium ipsum porta justo integer
              </p>

              {/* Button */}
              <Link href="#" className="btn btn-md btn-color-02 tra-white-hover">
                Book an Appointment
              </Link>

            </div>
          </div>	{/* END BANNER TEXT */}

        </div>    {/* End row */}	
      </div>	   {/* End container */}	
    </section>	/* END BANNER-4 */
  );
};

export default Banner4;