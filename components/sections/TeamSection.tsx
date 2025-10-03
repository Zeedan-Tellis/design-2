'use client'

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
  }
]

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function TeamSection({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section id="team-1" className="bg-color-01 team-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <HeadingSection
              watermark={watermark}
              title={title}
         description={description}
              />

        {/* TEAM MEMBERS WRAPPER */}
        <div className="team-members-wrapper">
          <div className="row">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="team-member">

                  {/* Team Member Photo */}
                  <div className="team-member-photo">
                    <div className="hover-overlay">
                      <img
                        className="img-fluid"
                        src={member.image}
                        alt="team-member-foto"
                      />
                      <div className="item-overlay"></div>

                      {/* Social Icons */}
                      <div className="tm-social">
                        <ul className="m-0 p-0">
                          {member.social.facebook && (
                            <li>
                              <a href={member.social.facebook} className="facebook">
                                <i className="fab fa-facebook-f"></i>
                              </a>
                            </li>
                          )}
                          {member.social.twitter && (
                            <li>
                              <a href={member.social.twitter} className="twitter">
                                <i className="fab fa-twitter"></i>
                              </a>
                            </li>
                          )}
                          {member.social.instagram && (
                            <li>
                              <a href={member.social.instagram} className="instagram">
                                <i className="fab fa-instagram"></i>
                              </a>
                            </li>
                          )}
                          {member.social.linkedin && (
                            <li>
                              <a href={member.social.linkedin} className="linkedin">
                                <i className="fab fa-linkedin-in"></i>
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Team Member Meta */}
                  <div className="tm-meta">
                    <h6 className="h6-md">{member.name}</h6>
                    <p className="p-sm txt-color-03">{member.title}</p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
