'use client'

import HeadingSection from "./HeadingSection"

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function Faq({ watermark, title, description }: HeadingSectionProps) {
  return (
    <section id="faqs-1" className="bg-color-01 wide-100 faqs-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="m-10 mt-0">
        <HeadingSection
              watermark={watermark}
              title={title}
         description={description}
              />
        </div>

        {/* FAQs-1 QUESTIONS */}
        <div className="faqs-1-questions pc-15">
          <div className="row">

            {/* QUESTIONS WRAPPER */}
            <div className="col-lg-6">
              <div className="questions-wrapper pc-30">

                {/* QUESTION #1 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>1.</span> Getting started with Treko</h5>

                  {/* Answer */}
                  <p className="txt-color-05">Etiam amet mauris suscipit in odio. Integer congue undo metus. Vitae arcu mollis
                     blandit ultrice ligula egestas and magna suscipit lectus  magna suscipit luctus blandit
                  </p>

                </div>

                {/* QUESTION #2 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>2.</span> How do I schedule an appointment?</h5>

                  {/* Answer */}
                  <ul className="simple-list txt-color-05">

                    <li className="list-item">
                      <p>Aliqum mullam blandit and tempor sapien donec ipsum at gravida porta. Velna vitae
                         auctor congue
                      </p>
                    </li>

                    <li className="list-item">
                      <p>Quaerat sodales and sapien euismod blandit a purus luctus neque purus sagittis
                         sapien undo sodales and luctus
                      </p>
                    </li>

                  </ul>

                </div>

                {/* QUESTION #3 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>3.</span> Can I bring my kids to The Spa?</h5>

                  {/* Answer */}
                  <p className="txt-color-05">Praesent semper lacus sed cursus porta, feugiat primis luctus in ligula eros ac
                     ligula massa and faucibus orci a luctus aliquet and molestie purus venenatis aliquam eget lacinia
                  </p>

                </div>

              </div>
            </div>	{/* END QUESTIONS WRAPPER */}

            {/* QUESTIONS WRAPPER */}
            <div className="col-lg-6">
              <div className="questions-wrapper pc-30">

                {/* QUESTION #4 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>4.</span> What if I have lost my gift certificate?</h5>

                  {/* Answer */}
                  <ul className="simple-list txt-color-05">

                    <li className="list-item">
                      <p>Aliqum mullam blandit and tempor sapien donec ipsum at gravida porta. Velna vitae
                         auctor congue tristique
                      </p>
                    </li>

                    <li className="list-item">
                      <p>Cubilia laoreet augue egestas a luctus donec diam quaerat sodales and sapien euismod blandit
                         a purus luctus neque purus sagittis sapien undo sodales and luctus
                      </p>
                    </li>

                  </ul>

                </div>

                {/* QUESTION #5 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>5.</span> What if I have special medical conditions?</h5>

                  {/* Answer */}
                  <p className="txt-color-05">Cubilia laoreet augue egestas a luctus donec diam curabite vitae dapibus libero
                     quisque tristique and neque blandit
                  </p>

                </div>

                {/* QUESTION #6 */}
                <div className="question">

                  {/* Question */}
                  <h5 className="h5-xs txt-color-01"><span>6.</span> What if I'm late?</h5>

                  {/* Answer */}
                  <p className="txt-color-05">Praesent semper lacus sed cursus porta, feugiat primis luctus in ligula eros ac
                     ligula  massa in faucibus orci luctus an ultrices posuere ante ipsum primis in faucibus odio.
                  </p>

                </div>

              </div>
            </div>	{/* END QUESTIONS WRAPPER */}

          </div>	{/* End row */}
        </div>	{/* END FAQs-1 QUESTIONS */}

        {/* MORE QUESTIONS BUTTON */}
        <div className="row">
          <div className="col-md-12">
            <div className="more-questions-btn text-center">
              <a href="contacts.html" className="btn btn-md btn-color-02 tra-02-hover">Still Have A Question?</a>
            </div>
          </div>
        </div>

      </div>     {/* End container */}
    </section>
  )
}