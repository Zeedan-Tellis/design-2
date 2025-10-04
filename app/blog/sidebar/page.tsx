import React from 'react'
import AboutHero from '@/components/sections/AboutHero'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'
import BlogSidebar from '@/components/sections/BlogSidebar'
import BlogSidebarLayout from '@/components/sections/BlogSidebarLayout'

export default function BlogGridPage() {
  return (
    <>
    <AboutHero 
                title="Latest News & Events"
                description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
                breadcrumb="Our Blog"
              />
    
      <BlogSidebarLayout/>
      
            
    <Banner5/>
    <Footer/>
    </>
  )
}