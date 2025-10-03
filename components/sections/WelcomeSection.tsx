"use client";

import Image from "next/image";
import HeadingSection from "./HeadingSection";


export default function WelcomeSection() {
  return (
    <section id="welcome" className="bg-color-02 wide-100 about-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">
              <HeadingSection
                watermark="Welcome To"
                title="Massage Therapy Center"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center gap-0">
        {/* ABOUT BOX #1 - Main Box */}
        <div className="row d-flex align-items-center bg-color-05 no-gutters ">
          {/* Image */}
          <div className="col-lg-6">
            <div className="img-block">
              <Image 
                src="/images/image-06.jpg" 
                alt="about-image" 
                width={800} 
                height={600} 
                className="img-fluid"
              />
            </div>
          </div>

          {/* Text */}
          <div className="col-lg-6">
            <div id="a4-1" className="abox-2 p-10">
              {/* Title */}
              <h4 className="h4-sm txt-color-01">Skincare and Face Masks</h4>

              {/* List */}
              <ul className="txt-list txt-color-01">
                <li className="list-item">
                  <i className="fas fa-genderless"></i>
                  <p>Fringilla risus nec, luctus mauris an auctor purus blandit</p>
                </li>
                <li className="list-item">
                  <i className="fas fa-genderless"></i>
                  <p>An enim nullam tempor sapien gravida donec ipsum and blandit an egestas porta justo integer odio vitae auctor</p>
                </li>
                <li className="list-item">
                  <i className="fas fa-genderless"></i>
                  <p>Magna at pretium purus pretium and ligula rutrum laoreet augue in cubilia laoreet an augue egestas ipsum vitae</p>
                </li>
              </ul>

              {/* Button */}
              <a href="#" className="btn btn-color-02 tra-01-hover mt-20">Read More</a>
            </div>
          </div>
        </div>

        {/* ABOUT BOXES WRAPPER */}
        <div className="">
          <div className="row d-flex align-items-center no-gutters">
            {/* ABOUT BOX #2 */}
            <div className="col-lg-6 bg-color-03 white-color">
              <div className="row d-flex align-items-center no-gutters">
                {/* Image */}
                <div className="col-md-5 col-lg-6 ">
                  <div className="img-block">
                    <Image 
                      src="/images/image-07.jpg" 
                      alt="about-image" 
                      width={800} 
                      height={800} 
                      className="img-fluid"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="col-md-7 col-lg-6">
                  <div id="a4-2" className="abox-2">
                    <h5 className="h5-md">SPA Facials</h5>
                    <p>Magnis nulla dolor a suscipit augue iaculis purus tempor at magna ipsum and primis vitae purus ipsum a congue magna dictum diam pulvinar</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ABOUT BOX #3 */}
            <div className="col-lg-6 bg-color-03">
              <div className="row d-flex align-items-center no-gutters">
                {/* Image */}
                <div className="col-md-5 col-lg-6">
                  <div className="img-block">
                    <Image 
                      src="/images/image-08.jpg" 
                      alt="about-image" 
                      width={800} 
                      height={800} 
                      className="img-fluid"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="col-md-7 col-lg-6">
                  <div id="a4-3" className="abox-2">
                    <h5 className="h5-md">Aromatherapy</h5>
                    <p>Magnis nulla dolor a suscipit augue iaculis purus tempor at magna ipsum and primis vitae purus ipsum a congue magna dictum diam pulvinar</p>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
