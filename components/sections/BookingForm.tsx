'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'


export default function BookingForm() {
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
    <section className="relative py-20 bg-pink-50">
      <div className="mx-36">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-rouge-script text-pink-200 text-6xl mb-4 opacity-20">Book Now</h2>
          <h3 className="font-rouge-script text-3xl md:text-4xl text-pink-800 mb-6 -mt-12">
            Book Your Treatment
          </h3>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor 
            primis libero tempus, blandit a cursus varius at magna tempor
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <select
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        required
                      >
                        <option value="">Select Treatment</option>
                        <option value="swedish-massage">Swedish Massage</option>
                        <option value="combination-massage">Combination Massage</option>
                        <option value="deep-tissue-massage">Deep Tissue Massage</option>
                        <option value="hot-stone-massage">Hot Stone Massage</option>
                        <option value="supreme-skincare">Supreme Skincare</option>
                        <option value="aromatherapy-facial">Aromatherapy Facial</option>
                        <option value="coconut-body">Coconut Body</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <select
                        name="patient"
                        value={formData.patient}
                        onChange={handleChange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        required
                      >
                        <option value="">Have You Visited Us Before?*</option>
                        <option value="new-patient">New Patient</option>
                        <option value="returning-patient">Returning Patient</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <Input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="focus:ring-2 focus:ring-pink-500"
                      required
                    />

                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name*"
                      className="focus:ring-2 focus:ring-pink-500"
                      required
                    />

                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address*"
                      className="focus:ring-2 focus:ring-pink-500"
                      required
                    />

                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number*"
                      className="focus:ring-2 focus:ring-pink-500"
                      required
                    />
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message ..."
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-vertical"
                    />
                  </div>

                  <div className="text-right">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#efa494] hover:bg-pink-700 text-white px-8 py-3 font-inter disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Booking...' : 'Book Now'}
                    </Button>
                  </div>

                  
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-rouge-script text-xl text-pink-800">Our Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">121 King Street, Melbourne,</p>
                <p className="text-gray-600">Victoria 3000 Australia</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-rouge-script text-xl text-pink-800">Contact Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-gray-600"><span className="font-semibold">Phone:</span> +12 3 3456 7890</p>
                <p className="text-gray-600"><span className="font-semibold">Email:</span> hello@yourdomain.com</p>
                <p className="text-gray-600"><span className="font-semibold">Skype:</span> support.spamagic</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-rouge-script text-xl text-pink-800">Working Hours</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-gray-600"><span className="font-semibold">Mon – Fri:</span> 9:00 AM - 7:00 PM</p>
                <p className="text-gray-600"><span className="font-semibold">Saturday:</span> 9:00 AM - 6:00 PM</p>
                <p className="text-gray-600"><span className="font-semibold">Sunday:</span> Closed</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      </div>
    </section>
  )
}