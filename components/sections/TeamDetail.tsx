'use client'

import { useState } from 'react'
import HeadingSection from "./HeadingSection"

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
  },
  {
    name: "Jessica Pead",
    title: "Beauty Expert",
    image: "/images/team-5.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Margaret Lewis",
    title: "Physiotherapist",
    image: "/images/team-6.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Hannah Miles",
    title: "Esthetician",
    image: "/images/team-7.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Olivia Grant",
    title: "Cosmetologist",
    image: "/images/team-8.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Emma Johnson",
    title: "Hair Stylist",
    image: "/images/team-1.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Michael Brown",
    title: "Massage Therapist",
    image: "/images/team-2.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Sarah Davis",
    title: "Nail Technician",
    image: "/images/team-3.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "David Wilson",
    title: "Makeup Artist",
    image: "/images/team-4.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Lisa Anderson",
    title: "Wellness Coach",
    image: "/images/team-5.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "James Taylor",
    title: "Skincare Specialist",
    image: "/images/team-6.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Amy Martinez",
    title: "Spa Consultant",
    image: "/images/team-7.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  },
  {
    name: "Robert Garcia",
    title: "Fitness Trainer",
    image: "/images/team-8.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    }
  },
  {
    name: "Jennifer White",
    title: "Yoga Instructor",
    image: "/images/team-1.jpg",
    social: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    }
  }
]

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function TeamDetail({ watermark, title, description }: HeadingSectionProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const membersPerPage = 8

  const totalPages = Math.ceil(teamMembers.length / membersPerPage)
  const startIndex = (currentPage - 1) * membersPerPage
  const currentMembers = teamMembers.slice(startIndex, startIndex + membersPerPage)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <>
    <section id="team-1" className="bg-color-01 wide-60 team-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">

              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Our Team</h2>

              {/* Title */}
              <h3 className="h3-xl txt-color-01">Relax, You're In Good Hands</h3>

              {/* Text */}
              <p className="p-lg txt-color-05">Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
                 primis libero tempus, blandit a cursus varius at magna tempor
              </p>

            </div>
          </div>
        </div>

        {/* TEAM MEMBERS WRAPPER */}
        <div className="tm-wrapper">
          <div className="row">
            {currentMembers.map((member, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="team-member">

                  {/* Team Member Photo */}
                  <div className="team-member-photo">
                    <div className="hover-overlay">

                      <img className="img-fluid" src={member.image} alt="team-member-foto" />

                      {/* Social Icons */}
                      <div className="tm-social clearfix">
                        <ul className="text-center clearfix">
                          {member.social.facebook && (
                            <li><a href={member.social.facebook} className="ico-facebook"><i className="fab fa-facebook-f"></i></a></li>
                          )}
                          {member.social.twitter && (
                            <li><a href={member.social.twitter} className="ico-twitter"><i className="fab fa-twitter"></i></a></li>
                          )}
                          {member.social.instagram && (
                            <li><a href={member.social.instagram} className="ico-instagram"><i className="fab fa-instagram"></i></a></li>
                          )}
                          {member.social.linkedin && (
                            <li><a href={member.social.linkedin} className="ico-linkedin"><i className="fab fa-linkedin-in"></i></a></li>
                          )}
                        </ul>
                      </div>

                    </div>
                  </div>

                  {/* Team Member Meta */}
                  <div className="tm-meta">
                    <h6 className="h6-lg txt-color-01">{member.name}</h6>
                    <span className="txt-color-06">{member.title}</span>
                  </div>

                </div>
              </div>
            ))}
          </div>	{/* End row */}
        </div>	{/* END TEAM MEMBERS WRAPPER */}

      </div>	   {/* End container */}
    </section>

    {/* PAGE PAGINATION */}
    <div className="bg-color-01 page-pagination division">
      <div className="container">
        <div className="row">
          <div className="col-md-12">

            <nav aria-label="Page navigation">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }} tabIndex={currentPage === 1 ? -1 : 0}>
                    <i className="fas fa-angle-left"></i>
                  </a>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                    <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(page); }}>
                      {page} <span className="sr-only">(current)</span>
                    </a>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <a className="page-link" href="#" onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }}>
                    <i className="fas fa-angle-right"></i>
                  </a>
                </li>
              </ul>
            </nav>

          </div>
        </div>  {/* End row */}
      </div> {/* End container */}
    </div>	{/* END PAGE PAGINATION */}
    </>
  )
}
