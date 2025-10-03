import React from 'react'
import BlogClassicLayout from '@/components/sections/BlogClassicLayout'
import AboutHero from '@/components/sections/AboutHero'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'

export default function BlogClassicPage() {
  return (
    <>
    <AboutHero 
            title="Our Team of Experts"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Our Experts"
          />
    {/* section needed */}
    <Banner5/>
    <Footer/>
    </>
  )
}