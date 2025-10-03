'use client';

import React, { useState } from 'react'
import BlogMasonryLayout from '@/components/sections/BlogMasonryLayout'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import AboutHero from '@/components/sections/AboutHero';

export default function BlogMasonryPage() {
  const [activeFilter, setActiveFilter] = useState('*');

  const handleFilter = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <>
       <AboutHero 
                  title="Latest News & Events"
                  description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
                  breadcrumb="Our Blog"
                />
          <div className="min-h-screen pt-20 mx-36">
            <BlogMasonryLayout  />
          </div>
      <Banner5/>
      <Footer/>
    </>
  )
}