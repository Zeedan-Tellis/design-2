"use client";

import HeadingSection from "./HeadingSection";

const services = [
  {
    id: 1,
    title: "Aromatherapy",
    description:
      "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
    image: "/images/serv-01.png",
  },
  {
    id: 2,
    title: "Relax",
    description:
      "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
    image: "/images/serv-02.png",
  },
  {
    id: 3,
    title: "Massage",
    description:
      "Porta semper lacus cursus feugiat primis ultrice in ligula risus auctor tempus dolor feugiat lacinia ultrice in ligula",
    image: "/images/serv-03.png",
  },
];

export default function ServicesSection() {
  return (
    <section id="services-1" className="bg-color-01 wide-60 services-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">
              <HeadingSection
                watermark="Feel Special"
                title="Making You More Stylish"
                description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"
              />
            </div>
          </div>
        </div>

        {/* SERVICES-1 WRAPPER */}
        <div className="sbox-1-wrapper">
          <div className="row">
            {services.map((service) => (
              <div key={service.id} className="col-md-4">
                <div className="sbox-1">
                  {/* Image */}
                  <img
                    className="img-fluid"
                    src={service.image}
                    alt="service-image"
                  />

                  {/* Title */}
                  <h5 className="h5-md txt-color-01">{service.title}</h5>

                  {/* Text */}
                  <p className="txt-color-05">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
