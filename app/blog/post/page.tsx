import React from 'react'
import SinglePostSection from '@/components/sections/SinglePostSection'
import AboutHero from '@/components/sections/AboutHero'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'

export default function SinglePostPage() {
  return (
    <>
    <AboutHero 
                title="Latest News & Events"
                description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
                breadcrumb="Our Blog"
              />
    <div className="min-h-screen pt-20 mx-36">
      <SinglePostSection />
    </div>
    <Banner5/>
    <Footer/>
    </>
  )
}