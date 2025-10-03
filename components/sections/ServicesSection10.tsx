"use client";

import Link from "next/link";
import Image from "next/image";

type Service = {
  id: number;
  title: string;
  description: string;
  image: string;
  href?: string;
};

const services: Service[] = [
  {
    id: 1,
    title: "Combination Massage",
    description:
      "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-13.jpg",
    href: "/services",
  },
  {
    id: 2,
    title: "Special Care Solutions",
    description:
      "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-14.jpg",
    href: "/services",
  },
  {
    id: 3,
    title: "Relaxing & Body Treatments",
    description:
      "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-15.jpg",
    href: "/services",
  },
  {
    id: 4,
    title: "Oils & Aromatherapy",
    description:
      "Aliquam an augue suscipit luctus neque purus magna ipsum neque dolor",
    image: "/images/serv-16.jpg",
    href: "/services",
  },
];

export default function ServicesSection10() {
  return (
    <section id="services-10" className="bg-color-01 wide-60 services-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">
              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Our Services</h2>
              {/* Title  */}
              <h3 className="h3-xl txt-color-01">The Art Of Natural Beauty</h3>
              {/* Text */}
              <p className="p-lg txt-color-05">Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
                 primis libero tempus, blandit a cursus varius at magna tempor
              </p>
            </div>
          </div>
        </div>
        {/* SERVICES-10 WRAPPER */}
        <div className="sbox-10-wrapper">
          <div className="row">
            {services.map((service) => (
              <div key={service.id} className="col-md-6 col-lg-3">
                <div className="sbox-10 bg-white text-center">
                  {/* Image */}
                  <div className="sbox-10-img">
                    <div className="hover-overlay">
                      <Image
                        src={service.image}
                        alt={service.title}
                        width={640}
                        height={420}
                        className="img-fluid"
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        priority={service.id === 1}
                      />
                    </div>
                  </div>
                  {/* Text */}
                  <div className="sbox-10-txt">
                    {/* Title */}
                    <h5 className="h5-sm txt-color-01">{service.title}</h5>
                    {/* Text */}
                    <p className="txt-color-05">{service.description}</p>
                    {/* Button */}
                    <Link
                      href={service.href ?? "/services"}
                      className="btn p-sm btn-tra-01 color-02-hover"
                      aria-label={`Find out more about ${service.title}`}
                    >
                      Find Out More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>	   {/* End container */}
    </section>
  );
}
