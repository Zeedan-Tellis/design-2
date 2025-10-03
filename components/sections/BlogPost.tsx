'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { PlayCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export interface BlogPostData {
  id: number
  title: string
  category: string
  content: string
  author: string
  date: string
  image: string
  isVideo?: boolean
  videoUrl?: string
  comments?: number
  height?: 'small' | 'medium' | 'large'
}

interface BlogPostProps {
  post: BlogPostData
  index: number
  variant?: 'default' | 'compact'
}

export default function BlogPost({ post, index, variant = 'default' }: BlogPostProps) {
  // Define height classes based on post height
  const getImageHeight = (height?: string) => {
    switch (height) {
      case 'small': return 'h-40'
      case 'large': return 'h-64'
      default: return 'h-48' // medium
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-lg shadow-lg mb-6"
    >
      {/* Image with overlay */}
      <div className="relative overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          width={400}
          height={300}
          className={`w-full ${getImageHeight(post.height)} object-cover transition-transform duration-500 group-hover:scale-110`}
        />

        {post.isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-white opacity-80 hover:opacity-100 transition-opacity" />
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#efa494]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h5 className="font-limelight text-xl mb-2 leading-tight">
              {post.title}
            </h5>
            <p className="font-inter text-white/90 text-sm">
              {post.category}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white p-6">
        <span className="text-xs text-[#efa494] font-inter font-semibold tracking-wider uppercase mb-3 block">
          {post.category}
        </span>

        <h3 className="font-limelight text-xl text-gray-900 mb-4 leading-tight group-hover:text-[#efa494] transition-colors duration-300">
          <Link href={`/blog/post/${post.id}`}>
            {post.title}
          </Link>
        </h3>

        <p className="text-gray-500 font-inter text-sm leading-relaxed mb-4 overflow-hidden" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical'}}>
          {post.content}
        </p>

        <div className="text-xs text-gray-400 font-inter">
          <span className="text-gray-600">{post.author}</span> - {post.date}
        </div>
      </div>
    </motion.div>
  )
}