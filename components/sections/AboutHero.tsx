'use client';

interface AboutHeroProps {
  title: string;
  description: string;
  breadcrumb: string;
  /** Optional background image path */
  bgImage?: string;
  /** CSS object-position value, e.g. 'center center', '50% 30%', 'top center' */
  focal?: string;
}

export default function AboutHero({
  title,
  description,
  breadcrumb,
  bgImage = '/images/about-page.jpg', // Default to match CSS
  focal = 'center center',
}: AboutHeroProps) {
  // Use inline style only for background image override, all other styling via CSS classes
  const sectionStyle = bgImage !== '/images/about-page.jpg' ? {
    backgroundImage: `url(${bgImage})`,
    backgroundAttachment: 'fixed',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: focal,
    backgroundSize: 'cover'
  } : {};

  return (
    <section
      id="about-page"
      className="bg-fixed wide-100 page-hero-section division"
      style={sectionStyle}
    >
      <div className="container">

        {/* PAGE HERO TEXT */}
        <div className="row">
          <div className="col-md-10 col-xl-8 offset-md-1 offset-xl-2">
            <div className="hero-txt text-center white-color">

              {/* Title */}
              <h2 className="h2-lg">{title}</h2>

              {/* Text */}
              <p className="p-lg">{description}</p>

            </div>
          </div>
        </div>    {/* END PAGE HERO TEXT */}

        {/* BREADCRUMB */}
        <div id="breadcrumb">
          <div className="row">
            <div className="col">
              <div className="breadcrumb-nav">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <a href="/">Home</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      {breadcrumb}
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>	{/* END BREADCRUMB */}

      </div>	   {/* End container */}
    </section>
  );
}
