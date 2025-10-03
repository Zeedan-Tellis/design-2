import React from "react";
import Image from "next/image";

const BookBanner = () => {
  return (
    <section id="book-banner" className="bg-01 about-section division position-relative">
      <div className="container-fluid p-0">
        <div className="row d-flex align-items-center m-0 position-relative">
          {/* TEXT BLOCK */}	
          <div className="col-md-6 col-lg-6 position-relative z-1 p-5">
            <div className="txt-block">
              {/* Title */}	
              <h3 className="h3-lg txt-color-01 ">Want to Make a Booking or Have a Question?</h3>

              {/* Text */}	
              <p className="p-xl txt-color-01 ">
                Call us : <span>+12 9 8765 4321</span> or fill out our online booking & enquiry 
                form and we will contact you
              </p>

              {/* Button */}	
              <a href="/booking" className="btn btn-md btn-color-02 color-01-hover">
                Make an Appointment
              </a>
            </div>
          </div>	

          {/* IMAGE BLOCK - Absolute positioned */}
          <div className="col-md-6 col-lg-6 position-absolute end-0 top-0 bottom-0 p-0">
            <div className="about-6-img h-100 w-100">
              <Image
                src="/images/image-04.jpg"
                alt="about-image"
                fill
                className="object-fit-cover"
                priority
              />
            </div>
          </div>
        </div>	
      </div>
    </section>
  );
};

export default BookBanner;