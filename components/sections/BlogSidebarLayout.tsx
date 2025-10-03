'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import BlogPost from '@/components/sections/BlogPost'
import BlogSidebar from '@/components/sections/BlogSidebar'
import { blogPosts } from '@/lib/blogData'

interface BlogSidebarLayoutProps {
  className?: string
}

export default function BlogSidebarLayout({ className = "" }: BlogSidebarLayoutProps) {
  return (
    <section className={`py-16 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {blogPosts.map((post, index) => (
              <BlogPost key={post.id} post={post} index={index} />
            ))}
          </div>
          <div className="lg:col-span-1">
            <BlogSidebar />
          </div>
        </div>
        
        {/* Pagination */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
          className="flex justify-center mt-12"
        >
          <nav className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="bg-[#efa494] text-white border-[#efa494]">
              1
            </Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">4</Button>
            <Button variant="outline" size="sm">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </nav>
        </motion.div>
      </div>
    </section>
  )
}