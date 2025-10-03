'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function OpeningHoursSection() {
  return (
    <section id="about-5" className="bg-color-01 pt-10 pb-20 rel about-section division">
      <div className="container">
        <div className="row d-flex align-items-center m-row">
          {/* ABOUT BANNER */}
          <div className="about-5-banner bg-color-09 white-color m-bottom">
            {/* Title */}
            <h5 className="h5-xl">Open Hours:</h5>
            {/* Text */}
            <p>An magnis nulla dolor sapien augue porta iaculis a purus tempor magna and vitae purus primis ipsum</p>
            {/* List */}
            <ul className="simple-list w-hours mb-20">
              <li className="list-item">
                <p>Mon – Fri : 9:00 AM - 7:00 PM</p>
              </li>
              <li className="list-item">
                <p>Saturday : 9:00 AM - 6:00 PM</p>
              </li>
              <li className="list-item">
                <p>Sunday : Closed</p>
              </li>
            </ul>	{/* End Text List */}
            {/* Button */}
            <Link href="/booking" className="btn btn-md btn-tra-white white-hover">
              Book Now
            </Link>
          </div>
          {/* ABOUT IMAGE */}
          <div className="col-md-12 col-lg-10 offset-lg-2 m-top">
            <div className="about-5-img">
              <Image
                className="img-fluid"
                src="/images/image-13.jpg"
                alt="about-image"
                width={1000}
                height={500}
                priority
              />
            </div>
          </div>
        </div>    {/* End row */}
      </div>     {/* End container */}
    </section>	
  );
}