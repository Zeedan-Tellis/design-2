"use client";

import { useState } from "react";
import { Metadata } from "next";
import Image from "next/image";
import AboutHero from "@/components/sections/AboutHero";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ServicesSection10 from "@/components/sections/ServicesSection10";
import Banner5 from "@/components/sections/Banner5";
import Footer from "@/components/layout/Footer";
import HeadingSection from "@/components/sections/HeadingSection";
import GiftSection from "@/components/sections/GiftSection";
import GiftCards from "@/components/sections/GiftCard";





export default function GiftCardsPage() {
 

  return (
    <>
     <AboutHero 
             title="Gift Certificate"
             description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
             breadcrumb="Gift Certificates"
           />
      <GiftCards watermark="Gift Cards" title="Experience Life With Colors" description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus" />
      <Banner5/>
      <Footer/>
    </>
  );
}