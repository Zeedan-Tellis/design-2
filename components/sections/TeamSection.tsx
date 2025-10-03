'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa'

const teamMembers = [
  {
    name: "Stacey Richardson",
    title: "Beauty Expert",
    image: "/images/team-1.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Jennifer Harper",
    title: "SPA Master",
    image: "/images/team-2.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Rodney Stratton",
    title: "Beautician",
    image: "/images/team-3.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Jane Smith",
    title: "Beauty Therapist",
    image: "/images/team-4.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  }
]

export default function TeamSection() {
  return (
    <section id="team-1" className=" py-16 mx-36">
      <div className="container mx-auto px-4">
        {/* SECTION TITLE */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <div className="mb-12 relative">
            {/* Transparent Header */}
            <h2 className="text-7xl absolute inset-x-0 -top-12 opacity-50 font-rouge-script text-[#efa494] mb-4 tracking-wide">Our Team</h2>

            {/* Title */}
            <h3 className="text-4xl z-10 text-gray-500 mb-6 relative">Relax, You're In Good Hands</h3>

            {/* Text */}
            <p className="text-lg text-cgray-500 leading-relaxed">
              Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
              primis libero tempus, blandit a cursus varius at magna tempor
            </p>
          </div>
        </div>

        {/* TEAM MEMBERS WRAPPER */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="team-member bg-white overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-xl">
                {/* Team Member Photo */}
                <div className="team-member-photo relative overflow-hidden">
                  <div className="hover-overlay relative">
                    <Image
                      className="img-fluid w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                      src={member.image}
                      alt="team-member-foto"
                      width={300}
                      height={300}
                    />

                    {/* Social Icons */}
                    <div className="tm-social absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ul className="flex space-x-4">
                        {member.social.facebook && (
                          <li>
                            <a
                              href={member.social.facebook}
                              className="text-white hover:text-color-03 transition-colors duration-300"
                            >
                              <FaFacebookF className="text-xl" />
                            </a>
                          </li>
                        )}
                        {member.social.twitter && (
                          <li>
                            <a
                              href={member.social.twitter}
                              className="text-white hover:text-color-03 transition-colors duration-300"
                            >
                              <FaTwitter className="text-xl" />
                            </a>
                          </li>
                        )}
                        {member.social.instagram && (
                          <li>
                            <a
                              href={member.social.instagram}
                              className="text-white hover:text-color-03 transition-colors duration-300"
                            >
                              <FaInstagram className="text-xl" />
                            </a>
                          </li>
                        )}
                        {member.social.linkedin && (
                          <li>
                            <a
                              href={member.social.linkedin}
                              className="text-white hover:text-color-03 transition-colors duration-300"
                            >
                              <FaLinkedinIn className="text-xl" />
                            </a>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Team Member Meta */}
                <div className="tm-meta p-6 text-center">
                  <h6 className="text-xl font-semibold text-gray-500 mb-2">{member.name}</h6>
                  <span className="text-[#efa494] font-medium">{member.title}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
