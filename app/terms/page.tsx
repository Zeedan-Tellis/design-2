"use client";

import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/sections/AboutHero";
import Banner5 from "@/components/sections/Banner5";
import GallerySection from "@/components/sections/GallerySection";
import Terms from "@/components/sections/Terms";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import VideoSection from "@/components/sections/VideoSection";

export default function TermsPage() {
  return (
    <>
    <AboutHero 
            title="Terms & Conditions"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Terms & Conditions"
          />
          <Terms/>
          <Banner5/>
          <Footer/>
    </>
  );
}