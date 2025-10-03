import React from 'react'
import BlogClassicLayout from '@/components/sections/BlogClassicLayout'
import AboutHero from '@/components/sections/AboutHero'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'
import TeamDetail from '@/components/sections/TeamDetail'
export default function BlogClassicPage() {
  return (
    <>
    <AboutHero 
            title="Our Team of Experts"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Our Experts"
          />
    {/* section needed */}
   <div className="mt-60">
         <TeamDetail  watermark="Our Team"
                         title="Relax, You're In Good Hands"
                         description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
         </div>
    <Banner5/>
    <Footer/>
    </>
  )
}