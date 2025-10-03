'use client'

import { useState } from 'react'
import HeadingSection from './HeadingSection'

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

export default function BookingForm({ watermark, title, description }: HeadingSectionProps) {
  const [formData, setFormData] = useState({
    treatment: '',
    patient: '',
    date: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000))

    console.log('Booking submitted:', formData)
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="booking-1" className="bg-color-01 wide-40 booking-section division">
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

          {/* BOOKING FORM */}
          <div className="col-md-7 col-lg-8">
            <div className="form-holder pc-15 mb-40">
              <form name="bookinkform" className="row booking-form" onSubmit={handleSubmit}>

                {/* Form Select */}
                <div className="col-lg-6">
                  <select
                    id="inlineFormCustomSelect1"
                    name="treatment"
                    className="custom-select treatment"
                    value={formData.treatment}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Treatment</option>
                    <option>Swedish Massage</option>
                    <option>Combination Massage</option>
                    <option>Deep Tissue Massage</option>
                    <option>Hot Stone Massage</option>
                    <option>Supreme Skicare</option>
                    <option>Aromatherapy Facial</option>
                    <option>Coconut Body</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Form Select */}
                <div className="col-lg-6">
                  <select
                    id="inlineFormCustomSelect3"
                    name="patient"
                    className="custom-select patient"
                    value={formData.patient}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Have You Visited Us Before?*</option>
                    <option>New Patient</option>
                    <option>Returning Patient</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Form Input */}
                <div className="col-lg-6">
                  <input
                    id="datetimepicker"
                    type="text"
                    name="date"
                    className="form-control date"
                    placeholder="Appointment Date*"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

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
                <div className="col-lg-6">
                  <input
                    type="tel"
                    name="phone"
                    className="form-control phone"
                    placeholder="Phone Number*"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Form Textarea */}
                <div className="col-md-12">
                  <textarea
                    name="message"
                    className="form-control message"
                    rows={4}
                    placeholder="Your Message ..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                {/* Form Button */}
                <div className="col-md-12 mt-5 text-right">
                  <button
                    type="submit"
                    className="btn btn-md btn-color-02 color-01-hover submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Booking...' : 'Book Now'}
                  </button>
                </div>

                {/* Form Message */}
                <div className="col-md-12 booking-form-msg text-center">
                  <div className="sending-msg"><span className="loading"></span></div>
                </div>

              </form>
            </div>
          </div>	{/* END BOOKING FORM */}

          {/* CONTACTS INFO */}
          <div className="col-md-5 col-lg-4">
            <div className="contacts-info pc-25 mb-40">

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
          </div>	{/* END CONTACTS INFO */}

        </div>	{/* End row */}

      </div>	   {/* End container */}
    </section>
  )
}