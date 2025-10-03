'use client'

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer-1" className="bg-color-01 footer division">
      <div className="container">
        {/* FOOTER CONTENT */}
        <div className="row">
          {/* FOOTER INFO */}
          <div className="col-md-6 col-lg-4 col-xl-5">
            <div className="footer-info mb-40">
              {/* Logo */}
              <Image
                src="/images/logo-01.png"
                alt="footer-logo"
                width={204}
                height={60}
                className="mb-6"
              />

              {/* Footer Contacts */}
              <div className="footer-contacts txt-color-05 mt-25">
                {/* Address */}
                <p>121 King Street, Melbourne,</p> 
                <p>Victoria 3000 Australia</p>

                {/* Email */}
                <p className="foo-email">
                  E: <Link href="mailto:hello@yourdomain.com" className="txt-color-05">hello@yourdomain.com</Link>
                </p>

                {/* Phone */}
                <p>P: +12 9 8765 4321</p>
              </div>
            </div>	
          </div>	

          {/* FOOTER LINKS */}
          <div className="col-md-3 col-lg-2">
            <div className="footer-links mb-40">
              {/* Title */}
              <h6 className="h6-lg txt-color-01">About Us</h6>

              {/* Footer Links */}
              <ul className="clearfix txt-color-05">
                <li><p><Link href="#">About Us</Link></p></li>		
                <li><p><Link href="#">Contact Us</Link></p></li>	
                <li><p><Link href="#">Career</Link></p></li>	
                <li><p><Link href="#">Advertising</Link></p></li>
                <li><p><Link href="#">Reviews</Link></p></li>	
              </ul>
            </div>
          </div>

          {/* FOOTER LINKS */}
          <div className="col-md-3 col-lg-2">
            <div className="footer-links mb-40">
              {/* Title */}
              <h6 className="h6-lg txt-color-01">Userful Links</h6>

              {/* Footer List */}
              <ul className="clearfix txt-color-05">									
                <li><p><Link href="#">Location</Link></p></li>																	
                <li><p><Link href="#">Help & FAQs</Link></p></li>
                <li><p><Link href="#">Appointments</Link></p></li>
                <li><p><Link href="#">Membership</Link></p></li>	
                <li><p><Link href="#">Gift Cards</Link></p></li>						
              </ul>
            </div>
          </div>

          {/* FOOTER NEWSLETTER FORM */}
          <div className="col-md-8 col-lg-4 col-xl-3">
            <div className="footer-form mb-20">
              {/* Title */}
              <h6 className="h6-lg txt-color-01">Subscribe Us:</h6>

              {/* Text */}	
              <p className="txt-color-05 mb-20">Stay up to date with our latest news and our new products</p>

              {/* Newsletter Form Input */}
              <form className="newsletter-form">
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Email Address" 
                    required 
                    id="s-email" 
                  />								
                  <span className="input-group-btn">
                    <button type="submit" className="btn txt-color-06">
                      <i className="far fa-arrow-alt-circle-right"></i>
                    </button>
                  </span>
                </div>

                {/* Newsletter Form Notification */}		
                <label htmlFor="s-email" className="form-notification"></label>
              </form>
            </div>
          </div>	{/* END FOOTER NEWSLETTER FORM */}
        </div>	  {/* END FOOTER CONTENT */}

        {/* BOTTOM FOOTER */}
        <div className="bottom-footer txt-color-05">
          <div className="row d-flex align-items-center">
            {/* FOOTER COPYRIGHT */}
            <div className="col-lg-6">
              <div className="footer-copyright">
                <p>&copy; 2024 Spa Magic. All Rights Reserved</p>
              </div>
            </div>

            {/* BOTTOM FOOTER LINKS */}
            <div className="col-lg-6">
              <ul className="bottom-footer-list text-right clearfix">
                <li><p className="first-list-link"><Link href="#"><i className="fab fa-facebook-f"></i> Facebook</Link></p></li>	
                <li><p><Link href="#"><i className="fab fa-twitter"></i> Twitter</Link></p></li>
                <li><p><Link href="#"><i className="fab fa-instagram"></i> Instagram</Link></p></li>
                <li><p className="last-li"><Link href="#"><i className="fab fa-yelp"></i> Yelp</Link></p></li>
              </ul>
            </div>
          </div>  {/* End row */}
        </div>	{/* END BOTTOM FOOTER */}
      </div>	   {/* End container */}										
    </footer>	
  );
}