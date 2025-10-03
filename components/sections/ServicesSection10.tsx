"use client";

import Link from "next/link";
import Image from "next/image";
import HeadingSection from "./HeadingSection";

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

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function ServicesSection10({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section id="services-10" className="bg-color-01 wide-60 services-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <HeadingSection
              watermark={watermark}
              title={title}
         description={description}
              />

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
