'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface BlogPost {
  id: number
  title: string
  category: string
  content: string
  author: string
  date: string
  image: string
}

interface BlogCategorySectionProps {
  category: string
}

const allBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Hot Stone Massage Benefits and Techniques",
    category: "massage-therapy",
    content: "Discover the ancient art of hot stone massage and its incredible benefits for relaxation and healing...",
    author: "Jane Smith",
    date: "Sep 07, 2020",
    image: "/api/placeholder/400/300"
  },
  {
    id: 2,
    title: "Essential Oils for Aromatherapy",
    category: "aromatherapy",
    content: "Learn about the most effective essential oils for aromatherapy and their therapeutic properties...",
    author: "Sarah Wilson",
    date: "Aug 31, 2020",
    image: "/api/placeholder/400/300"
  },
  {
    id: 3,
    title: "Advanced Skincare Routine for Glowing Skin",
    category: "skincare",
    content: "Transform your skin with this comprehensive skincare routine designed by our expert aestheticians...",
    author: "Dr. Emily Chen",
    date: "Aug 28, 2020",
    image: "/api/placeholder/400/300"
  },
  {
    id: 4,
    title: "Deep Tissue Massage: What to Expect",
    category: "massage-therapy",
    content: "Understanding the benefits and process of deep tissue massage for muscle recovery and pain relief...",
    author: "Michael Roberts",
    date: "Aug 25, 2020",
    image: "/api/placeholder/400/300"
  },
  {
    id: 5,
    title: "Herbal Treatments for Natural Healing",
    category: "herbal-care",
    content: "Explore the power of herbal treatments and their role in natural healing and wellness...",
    author: "Lisa Park",
    date: "Aug 22, 2020",
    image: "/api/placeholder/400/300"
  },
  {
    id: 6,
    title: "Professional Facial Treatments Guide",
    category: "skincare",
    content: "A comprehensive guide to professional facial treatments and their benefits for different skin types...",
    author: "Amanda Taylor",
    date: "Aug 19, 2020",
    image: "/api/placeholder/400/300"
  }
]

const categories = [
  { name: "massage-therapy", displayName: "Massage Therapy", count: 9 },
  { name: "body-treatments", displayName: "Body Treatments", count: 5 },
  { name: "aromatherapy", displayName: "Aromatherapy", count: 13 },
  { name: "herbal-care", displayName: "Herbal Care", count: 12 },
  { name: "skincare", displayName: "Skincare", count: 8 }
]

const popularPosts = [
  {
    title: "Etiam sapien accumsan molestie ante empor ...",
    comments: 43,
    image: "/api/placeholder/80/80"
  },
  {
    title: "Blandit tempor sapien ipsum, porta justo ...",
    comments: 38,
    image: "/api/placeholder/80/80"
  },
  {
    title: "Cursus risus laoreet turpis auctor varius ...",
    comments: 29,
    image: "/api/placeholder/80/80"
  }
]

const tags = ["Massage", "Treatments", "Balance", "Aromatherapy", "Spa", "Hydrotherapy", "Herbal", "Relax", "Wellness"]
const instagramImages = Array.from({ length: 6 }, (_, i) => `/api/placeholder/100/100`)

export default function BlogCategorySection({ category }: BlogCategorySectionProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [visiblePosts, setVisiblePosts] = useState(6)

  // Filter posts by category
  const categoryPosts = allBlogPosts.filter(post => post.category === category)
  const categoryInfo = categories.find(cat => cat.name === category)
  
  const displayedPosts = categoryPosts.slice(0, visiblePosts)

  const loadMorePosts = () => {
    setVisiblePosts(prev => Math.min(prev + 6, categoryPosts.length))
  }

  const BlogPost = ({ post, index }: { post: BlogPost; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] as const }}
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative overflow-hidden">
        <Image 
          src={post.image} 
          alt={post.title}
          width={400}
          height={300}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      
      <div className="p-6">
        <span className="text-sm text-[#efa494] font-inter font-medium capitalize">
          {categoryInfo?.displayName || category.replace('-', ' ')}
        </span>
        
        <h3 className="font-rouge-script text-lg text-gray-900 mt-2 mb-3 hover:text-[#efa494] transition-colors duration-300">
          <Link href={`/blog/post/${post.id}`}>
            {post.title}
          </Link>
        </h3>
        
        <p className="text-gray-600 font-inter text-sm leading-relaxed mb-4">
          {post.content}
        </p>
        
        <p className="text-sm text-gray-500 font-inter">
          {post.author} - {post.date}
        </p>
      </div>
    </motion.div>
  )

  const Sidebar = () => (
    <aside className="space-y-8">
      {/* Search */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pr-10"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Categories</h5>
        <ul className="space-y-2">
          {categories.map((cat, index) => (
            <li key={index} className="flex justify-between items-center">
              <Link 
                href={`/blog/category/${cat.name}`} 
                className={`font-inter transition-colors ${
                  cat.name === category 
                    ? 'text-[#efa494] font-medium' 
                    : 'text-gray-600 hover:text-[#efa494]'
                }`}
              >
                {cat.displayName}
              </Link>
              <span className="text-gray-400 text-sm">({cat.count})</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Posts */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Popular Posts</h5>
        <ul className="space-y-4">
          {popularPosts.map((post, index) => (
            <li key={index} className="flex space-x-3">
              <Image 
                src={post.image} 
                alt="Popular post"
                width={60}
                height={60}
                className="w-15 h-15 object-cover rounded flex-shrink-0"
              />
              <div>
                <Link href="/blog/post/1" className="text-sm text-gray-600 hover:text-[#efa494] transition-colors font-inter">
                  {post.title}
                </Link>
                <p className="text-xs text-gray-400 mt-1">{post.comments} Comments</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags Cloud */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Tags Cloud</h5>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span key={index} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-pink-100 hover:text-[#efa494] transition-colors cursor-pointer font-inter">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Instagram */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Instagram</h5>
        <div className="grid grid-cols-3 gap-2">
          {instagramImages.map((image, index) => (
            <Image 
              key={index}
              src={image} 
              alt="Instagram"
              width={80}
              height={80}
              className="w-full h-20 object-cover rounded hover:opacity-80 transition-opacity cursor-pointer"
            />
          ))}
        </div>
      </div>
    </aside>
  )

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
              className="mb-8"
            >
              <h2 className="font-rouge-script text-3xl text-gray-900 mb-2">
                {categoryInfo?.displayName || category.replace('-', ' ')} Posts
              </h2>
              <p className="text-gray-600 font-inter">
                Showing {displayedPosts.length} of {categoryPosts.length} posts in this category
              </p>
            </motion.div>

            {/* Posts Grid */}
            {categoryPosts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {displayedPosts.map((post, index) => (
                    <BlogPost key={post.id} post={post} index={index} />
                  ))}
                </div>

                {/* Load More Button */}
                {visiblePosts < categoryPosts.length && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
                    className="text-center"
                  >
                    <Button 
                      onClick={loadMorePosts}
                      variant="outline"
                      className="border-[#efa494] text-[#efa494] hover:bg-[#efa494] hover:text-white"
                    >
                      Load More Posts ({categoryPosts.length - visiblePosts} remaining)
                    </Button>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
                className="text-center py-12"
              >
                <h3 className="font-rouge-script text-2xl text-gray-900 mb-4">No Posts Found</h3>
                <p className="text-gray-600 font-inter mb-6">
                  There are no posts in the {categoryInfo?.displayName || category} category yet.
                </p>
                <Link href="/blog">
                  <Button variant="outline" className="border-[#efa494] text-[#efa494] hover:bg-[#efa494] hover:text-white">
                    Browse All Posts
                  </Button>
                </Link>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </div>
    </section>
  )
}