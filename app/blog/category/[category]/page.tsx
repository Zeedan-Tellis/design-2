import React from 'react'
import BlogCategorySection from '@/components/sections/BlogCategorySection'
import { notFound } from 'next/navigation'
import AboutHero from '@/components/sections/AboutHero'
import { Header } from '@radix-ui/react-accordion'
import BlogClassicLayout from '@/components/sections/BlogClassicLayout'
import Banner5 from '@/components/sections/Banner5'
import Footer from '@/components/layout/Footer'

interface CategoryPageProps {
  params: {
    category: string
  }
}

const validCategories = [
  'massage-therapy',
  'body-treatments', 
  'aromatherapy',
  'herbal-care',
  'skincare'
]

export default function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params

  // Validate category
  if (!validCategories.includes(category)) {
    notFound()
  }

  const getCategoryDisplayName = (cat: string) => {
    const categoryMap: { [key: string]: string } = {
      'massage-therapy': 'Massage Therapy',
      'body-treatments': 'Body Treatments',
      'aromatherapy': 'Aromatherapy',
      'herbal-care': 'Herbal Care',
      'skincare': 'Skincare'
    }
    return categoryMap[cat] || cat
  }

  return (
    <>
    <AboutHero 
            title="Latest News & Events"
            description="Sapien gravida donec pretium ipsum porta justo integer at feugiat velna vitae auctor an integera magna purus"
            breadcrumb="Our Blog"
          />
    <div className="min-h-screen pt-20 mx-36">
      <BlogCategorySection category={''} />
    </div>
    <Banner5/>
    <Footer/>
    </>
  )
}