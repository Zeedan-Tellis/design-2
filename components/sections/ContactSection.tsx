'use client'

import { motion } from 'framer-motion'

export default function ContactSection() {
  return (
    <section id="contacts-1" className="bg-color-02 wide-60 contacts-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-title mb-60 text-center">
              {/* Transparent Header */}
              <h2 className="tra-header txt-color-02">Contact Us</h2>

              {/* Title */}
              <h3 className="h3-xl txt-color-01">Have Any Questions?</h3>

              {/* Text */}
              <p className="p-lg txt-color-05">Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor
                 primis libero tempus, blandit a cursus varius at magna tempor
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          {/* CONTACT FORM */}
          <div className="col-md-7 col-lg-8">
            <div className="google-map mb-40">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8393924898796!2d144.9536363151022!3d-37.817230742014345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4e793770d3%3A0x9e44d6ad0d76ba7c!2zMTIxIEtpbmcgU3QsIE1lbGJvdXJuZSBWSUMgMzAwMCwg0JDQstGB0YLRgNCw0LvQuNGP!5e0!3m2!1sru!2sua!4v1469002590349" width="600" height="450"></iframe>
            </div>
          </div>

          {/* CONTACTS INFO */}
          <div className="col-md-5 col-lg-4">
            <div className="contacts-info pc-25 mt-35 mb-40">
              {/* LOCATION */}
              <div className="cbox-1 mb-30">
                <h5 className="h5-sm txt-color-01">Our Location</h5>
                <p className="p-md txt-color-05">121 King Street, Melbourne,</p>
                <p className="p-md txt-color-05">Victoria 3000 Australia</p>
              </div>

              {/* PHONES */}
              <div className="cbox-1 mb-30">
                <h5 className="h5-sm txt-color-01">Contact Info</h5>
                <p className="p-md txt-color-05"><span>Phone :</span> +12 3 3456 7890</p>
                <p className="p-md txt-color-05"><span>Email :</span> <a href="mailto:yourdomain@mail.com">hello@yourdomain.com</a></p>
                <p className="p-md txt-color-05"><span>Skype :</span> <a href="tel:123456789">support.spamagic</a></p>
              </div>

              {/* EMAILS */}
              <div className="cbox-1">
                <h5 className="h5-sm txt-color-01">Working Hours</h5>
                <p className="p-md txt-color-05"><span>Mon – Fri :</span> 9:00 AM - 7:00 PM</p>
                <p className="p-md txt-color-05"><span>Saturday :</span> 9:00 AM - 6:00 PM</p>
                <p className="p-md txt-color-05"><span>Sunday :</span> Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
