'use client';

import HeadingSection from "./HeadingSection"

const serviceItems = [
  {
    title: "Massage Therapy",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-04.jpg",
    href: "service-details.html"
  },
  {
    title: "Skin Care",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-05.jpg",
    href: "service-details.html"
  },
  {
    title: "Body Treatments",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-06.jpg",
    href: "service-details.html"
  },
  {
    title: "Aromatherapy",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-07.jpg",
    href: "service-details.html"
  },
  {
    title: "Hydrotherapy",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-08.jpg",
    href: "service-details.html"
  },
  {
    title: "Herbal Care",
    description: "Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit at purus venenatis",
    image: "/images/serv-09.jpg",
    href: "service-details.html"
  }
]

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function Services3({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section id="services-3" className="bg-color-01 wide-70 services-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <HeadingSection
              watermark={watermark}
              title={title}
         description={description}
              />

        {/* SERVICES-3 WRAPPER */}
        <div className="sbox-3-wrapper">
          <div className="row">

            {/* SERVICE BOX #1 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-04.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Massage Therapy</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

            {/* SERVICE BOX #2 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-05.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt txt-color-05">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Skin Care</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

            {/* SERVICE BOX #3 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-06.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt txt-color-05">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Body Treatments</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

            {/* SERVICE BOX #4 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-07.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt txt-color-05">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Aromatherapy</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

            {/* SERVICE BOX #5 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-08.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt txt-color-05">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Hydrotherapy</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

            {/* SERVICE BOX #6 */}
            <div className="col-md-6 col-lg-4">
              <div className="sbox-3 bg-white">

                {/* Image */}
                <div className="sbox-3-img">
                  <div className="hover-overlay">
                    <img className="img-fluid" src="/images/serv-09.jpg" alt="service-image" />
                  </div>
                </div>

                {/* Text */}
                <div className="sbox-3-txt txt-color-05">

                  {/* Link */}
                  <h5 className="h5-md txt-color-01"><a href="#">Herbal Care</a></h5>

                  {/* Text */}
                  <p className="txt-color-05">Augue luctus neque purus an ipsum neque dolor primis libero tempus at blandit
                     at purus venenatis
                  </p>

                  {/* Link */}
                  <div className="sbox-3-link">
                    <a href="service-details.html" className="btn btn-tra-01 color-02-hover">Read More</a>
                  </div>

                </div>

              </div>
            </div>

          </div>  {/* End row */}
        </div>	{/* END SERVICES-3 WRAPPER */}

      </div>	   {/* End container */}
    </section>
  )
}
