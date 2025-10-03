'use client'

import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const categories = [
  { name: "Massage Therapy", count: 9 },
  { name: "Body Treatments", count: 5 },
  { name: "Aromatherapy", count: 13 },
  { name: "Herbal Care", count: 12 }
]

const popularPosts = [
  {
    title: "Etiam sapien accumsan molestie ante empor ...",
    comments: 43,
    image: "/images/blog/latest-post-1.jpg"
  },
  {
    title: "Blandit tempor sapien ipsum, porta justo ...",
    comments: 38,
    image: "/images/blog/latest-post-2.jpg"
  },
  {
    title: "Cursus risus laoreet turpis auctor varius ...",
    comments: 29,
    image: "/images/blog/latest-post-3.jpg"
  }
]

const tags = ["Massage", "Treatments", "Balance", "Aromatherapy", "Spa", "Hydrotherapy", "Herbal", "Relax", "Wellness"]

const instagramImages = [
  "/images/blog/img-04.jpg",
  "/images/blog/img-05.jpg",
  "/images/blog/img-07.jpg",
  "/images/blog/img-08.jpg",
  "/images/blog/img-09.jpg",
  "/images/blog/img-10.jpg"
]

interface BlogSidebarProps {
  className?: string
}

export default function BlogSidebar({ className = "" }: BlogSidebarProps) {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <aside className={`space-y-8 ${className}`}>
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
          {categories.map((category, index) => (
            <li key={index} className="flex justify-between items-center">
              <Link href={`/blog/category/${category.name.toLowerCase().replace(' ', '-')}`} className="text-gray-600 hover:text-[#efa494] transition-colors font-inter">
                {category.name}
              </Link>
              <span className="text-gray-400 text-sm">({category.count})</span>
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

      {/* Image Widget */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Image Widget</h5>
        <Image
          src="/images/blog/image-widget.jpg"
          alt="Widget"
          width={300}
          height={200}
          className="w-full h-32 object-cover rounded"
        />
      </div>

      {/* Text Widget */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h5 className="font-rouge-script text-lg text-gray-900 mb-4">Text Widget</h5>
        <p className="text-gray-600 font-inter text-sm">
          Mauris id class aptent taciti nostra, per eget gravida donec enim ipsum porta justo integer at velna auctor vitae magna, vitae suscipit
        </p>
      </div>
    </aside>
  )
}