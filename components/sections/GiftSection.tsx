'use client';

import HeadingSection from "./HeadingSection"

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function GiftSection({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section id="about-8" className="bg-fixed bg-01 wide-60 rel about-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <div className="section-title mb-50">
        <HeadingSection
         watermark={watermark}
         title={title}
         description={description}
        />
        </div>

        <div className="row">
          <div className="col-xl-10 offset-xl-1">

            {/* ABOUT-8 WRAPPER */}
            <div className="abox-3-wrapper text-center">
              <div className="row d-flex align-items-center">

                {/* ABOUT BOX #1 */}
                <div id="a8-1" className="col-md-4">
                  <a href="gift-cards.html">
                    <div className="abox-4 bg-white">
                      <div className="abox-4-txt">
                        <h5 className="h5-sm txt-color-01">Combination Massage</h5>
                        <span className="txt-color-04">-25%</span>
                      </div>
                    </div>
                  </a>
                </div>

                {/* ABOUT BOX #2 */}
                <div id="a8-2" className="col-md-4">
                  <a href="gift-cards.html">
                    <div className="abox-4 bg-color-07">
                      <div className="abox-4-txt">
                        <h5 className="h5-sm white-color">Deep Tissue Massage</h5>
                        <span className="white-color">-30%</span>
                      </div>
                    </div>
                  </a>
                </div>

                {/* ABOUT BOX #3 */}
                <div id="a8-3" className="col-md-4">
                  <a href="gift-cards.html">
                    <div className="abox-4 bg-color-01">
                      <div className="abox-4-txt">
                        <h5 className="h5-sm txt-color-01">Aromatherapy Facial</h5>
                        <span className="txt-color-03">-12%</span>
                      </div>
                    </div>
                  </a>
                </div>

              </div>  {/* End row */}
            </div>	{/* END ABOUT-8 WRAPPER */}

          </div>
        </div>

      </div>

      {/* Content Image */}
      <div className="content-img pt-30">
        <div className="ab-img-01"><img className="img-fluid" src="/images/ab-img-01.png" alt="content-image"/></div>
      </div>

    </section>
  )
}
