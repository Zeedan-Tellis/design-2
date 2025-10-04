"use client";

import { useState } from "react";
import HeadingSection from "./HeadingSection";

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function ContactForm({ watermark, title, description }: HeadingSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Contact form submitted:", formData);
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contacts-3" className="bg-color-01 wide-60 contacts-section division">
      <div className="container">

        {/* SECTION TITLE */}
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

        {/* GOOGLE MAP */}
        <div className="row">
          <div className="col-md-12">
            <div className="google-map mb-80">

              {/* Embedded Google Map using an iframe */}
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8393924898796!2d144.9536363151022!3d-37.817230742014345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4e793770d3%3A0x9e44d6ad0d76ba7c!2zMTIxIEtpbmcgU3QsIE1lbGJvdXJuZSBWSUMgMzAwMCwg0JDQstGB0YLRgNCw0LvQuNGP!5e0!3m2!1sru!2sua!4v1469002590349" width="600" height="450"></iframe>

            </div>
          </div>
        </div>	{/* END GOOGLE MAP */}

        <div className="row">

          {/* CONTACT FORM */}
          <div className="col-md-7 col-lg-8">

            {/* Title */}
            <h4 className="h4-xs txt-color-01">Send A Message</h4>

            {/* Text */}
            <p className="txt-color-05">If you want to ask anything just fill in the form below and send us.</p>

            {/* Form */}
            <div className="form-holder">
              <form name="contactform" className="row contact-form" onSubmit={handleSubmit}>

                {/* Form Input */}
                <div className="col-lg-6">
                  <input
                    type="text"
                    name="name"
                    className="form-control name"
                    placeholder="Your Name*"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Form Input */}
                <div className="col-lg-6">
                  <input
                    type="email"
                    name="email"
                    className="form-control email"
                    placeholder="Email Address*"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Form Input */}
                <div className="col-md-12">
                  <input
                    type="text"
                    name="subject"
                    className="form-control subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                {/* Form Textarea */}
                <div className="col-md-12">
                  <textarea
                    name="message"
                    className="form-control message"
                    rows={6}
                    placeholder="Your Message ..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                {/* Form Button */}
                <div className="col-md-12 mt-5 text-right">
                  <button
                    type="submit"
                    className="btn btn-md btn-color-02 tra-02-hover submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>

                {/* Form Message */}
                <div className="col-md-12 contact-form-msg text-center">
                  <div className="sending-msg"><span className="loading"></span></div>
                </div>

              </form>
            </div>
          </div>	{/* END CONTACT FORM */}

          {/* CONTACTS INFO */}
          <div className="col-md-5 col-lg-4">
            <div className="contacts-info mb-40">

              {/* Title */}
              <h4 className="h4-xs txt-color-01">Contact Details</h4>

              {/* Text */}
              <p className="txt-color-05">Integer congue magna pretium ligula at rutrum risus luctus a dolor auctor ipsum
                 blandit purus. Curabitur ac dapibus libero mauris donec
              </p>

              {/* LOCATION */}
              <div className="cbox-1 mt-25 mb-25">
                <h5 className="h5-xs txt-color-01">Our Location</h5>
                <p className="txt-color-05">121 King Street, Melbourne,</p>
                <p className="txt-color-05">Victoria 3000 Australia</p>
              </div>

              {/* PHONES */}
              <div className="cbox-1 mb-25">
                <h5 className="h5-xs txt-color-01">Contact Info</h5>
                <p className="txt-color-05"><span>Phone :</span> +12 3 3456 7890</p>
                <p className="txt-color-05"><span>Email :</span> <a href="mailto:yourdomain@mail.com">hello@yourdomain.com</a></p>
                <p className="txt-color-05"><span>Skype :</span> <a href="tel:123456789">support.spamagic</a></p>
              </div>

              {/* WORKING HOURS */}
              <div className="cbox-1">
                <h5 className="h5-xs txt-color-01">Working Hours</h5>
                <p className="txt-color-05"><span>Mon – Fri :</span> 9:00 AM - 7:00 PM</p>
                <p className="txt-color-05"><span>Saturday :</span> 9:00 AM - 6:00 PM</p>
                <p className="txt-color-05"><span>Sunday :</span> Closed</p>
              </div>

            </div>
          </div>	{/* END CONTACTS INFO */}

        </div>	{/* End row */}

      </div>	   {/* End container */}
    </section>
  );
}
