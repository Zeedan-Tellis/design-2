"use client";

import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import GallerySection from "@/components/sections/GallerySection";
import HeadingSection from "@/components/sections/HeadingSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import VideoSection from "@/components/sections/VideoSection";

export default function GalleryPage() {
  return (
    <>
    <AboutHero 
            title="Our Gallery"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Our Gallery"
          />
          <GallerySection watermark="Our Gallery"
                          title="Beautiful Skin Starts Here"
                          description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
          <VideoSection/>
          <div className="m-20 mb-0">
          <TestimonialsSection watermark="Testimonials" title="What Our Clients Say" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
          </div>
          <Banner5/>
          <Footer/>
    </>
  );
}