
import Image from "next/image";
import AboutHero from "@/components/sections/AboutHero";
import Footer from "@/components/layout/Footer";
import VideoSection from "@/components/sections/VideoSection";
import PricingSection from "@/components/sections/PricingSection";
import PricingSection2 from "@/components/sections/PricingSection2";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Banner4 from "@/components/sections/Banner4";
import BookBanner from "@/components/sections/BookBanner";
import PromoBanner from "@/components/sections/PromoBanner";



export default function ServiceDetailsPage() {
  return (
    <>
      <AboutHero 
        title="Service Details"
        description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
        breadcrumb="Service Details"
      />
      {/* service detail section */}
      <VideoSection/>
      <PricingSection2 watermark="Best Deals" title="Caring For Your Comforts" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <TestimonialsSection watermark="Testimonials" title="What Our Clients Say" description="Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor primis libero tempus, blandit a cursus varius at magna tempor"/>
      <PromoBanner/>
      <Footer/>
    </>
  );
}