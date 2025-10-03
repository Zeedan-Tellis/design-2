'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Search, PlayCircle, Facebook, Twitter, Bookmark, Reply } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Comment {
  id: number
  author: string
  date: string
  content: string
  avatar: string
  replies?: Comment[]
}

const comments: Comment[] = [
  {
    id: 1,
    author: "Thomas",
    date: "2 days ago",
    content: "Etiam sapien sem magna at vitae pulvinar congue augue egestas pretium neque id viverra suscipit egestas magna porta ratione, mollis risus lectus porta rutrum arcu aenean primis in augue luctus neque purus ipsum neque dolor primis purus efficitur ipsum primis in cubilia laoreet augue",
    avatar: "/api/placeholder/60/60",
    replies: [
      {
        id: 2,
        author: "David Clark",
        date: "4 days ago",
        content: "Etiam sapien sem magna at vitae pulvinar congue augue egestas pretium neque viverra suscipit porta ratione, mollis risus lectus porta aliquet lorem purus, quis mollis vitae",
        avatar: "/api/placeholder/60/60"
      }
    ]
  },
  {
    id: 3,
    author: "Jasmine",
    date: "7 days ago",
    content: "Porta ratione, mollis risus lectus porta rutrum arcu aenean primis in augue luctus neque purus ipsum neque dolor primis libero tempus, tempor posuere ligula varius impedit enim tempor vitae pulvinar at congue augue egestas. Praesent aliquet lorem purus, quis mollis nisi laoreet",
    avatar: "/api/placeholder/60/60"
  }
]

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

const tags = ["Massage", "Spa", "Relax", "Wellness"]
const instagramImages = Array.from({ length: 6 }, (_, i) => `/api/placeholder/100/100`)

export default function SinglePostSection() {
  const [newComment, setNewComment] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Comment submitted:', newComment)
    setNewComment({ name: '', email: '', message: '' })
  }

  const CommentComponent = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`flex space-x-4 ${isReply ? 'ml-12 mt-4' : 'mb-6'}`}>
      <Image 
        src={comment.avatar} 
        alt={comment.author}
        width={60}
        height={60}
        className="w-12 h-12 rounded-full flex-shrink-0"
      />
      <div className="flex-1">
        <div className="flex items-center space-x-4 mb-2">
          <h6 className="font-rouge-script text-gray-900">{comment.author}</h6>
          <span className="text-sm text-gray-500 font-inter">{comment.date} - </span>
          <button className="text-sm text-[#efa494] hover:text-pink-700 transition-colors font-inter">
            <Reply className="w-3 h-3 inline mr-1" />
            Reply
          </button>
        </div>
        <p className="text-gray-600 font-inter text-sm leading-relaxed mb-4">
          {comment.content}
        </p>
        {comment.replies && comment.replies.map(reply => (
          <CommentComponent key={reply.id} comment={reply} isReply={true} />
        ))}
      </div>
    </div>
  )

  const Sidebar = () => (
    <aside className="space-y-8">
      {/* Search */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="relative">
          <Input
            type="text"
            placeholder="Search"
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
          src="/api/placeholder/300/200" 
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

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.article 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
              className="bg-white rounded-lg overflow-hidden shadow-sm"
            >
              {/* Featured Image */}
              <div className="relative">
                <Image 
                  src="/api/placeholder/800/400" 
                  alt="Blog post"
                  width={800}
                  height={400}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>

              <div className="p-8">
                {/* Post Meta */}
                <div className="mb-6">
                  <span className="text-sm text-[#efa494] font-inter font-medium">Skincare</span>
                  <h1 className="font-rouge-script text-3xl md:text-4xl text-gray-900 mt-2 mb-4">
                    Quaerat neque purus ipsum neque dolor primis libero
                  </h1>
                  <p className="text-gray-500 font-inter">Jane Smith - Sep 07, 2020</p>
                </div>

                {/* Post Content */}
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-600 font-inter leading-relaxed mb-6">
                    Aliqum mullam blandit tempor sapien gravida a donec ipsum, at porta justo. Velna vitae auctor congue magna nihil impedit ligula risus. Mauris donec ociis undo magnis sapien etiam sapien sagittis congue tempor a gravida donec enim ipsum porta justo integer at odio velna. Gravida Maecenas porttitor nunc, quis vehicula magna at luctus tempor.
                  </p>

                  <p className="text-gray-600 font-inter leading-relaxed mb-8">
                    Aliqum mullam blandit tempor sapien gravida donec ipsum, at porta justo. Velna vitae auctor congue magna nihil impedit ligula risus. Mauris donec ociis and magnis sapien etiam sapien sem sagittis congue tempor gravida donec enim ipsum porta justo integer at odio velna
                  </p>

                  {/* Inner Images */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <Image 
                        src="/api/placeholder/400/300" 
                        alt="Post image"
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <p className="text-sm text-gray-500 mt-2 font-inter">Maecenas gravida porttitor vehicula magna</p>
                    </div>
                    <div>
                      <Image 
                        src="/api/placeholder/400/300" 
                        alt="Post image"
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <p className="text-sm text-gray-500 mt-2 font-inter">Gravida porttitor nunc, quis vehicula tempor</p>
                    </div>
                  </div>

                  <p className="text-gray-600 font-inter leading-relaxed mb-6">
                    Nulla tincidunt volutpat tincidunt. Pellentesque habitant morbi tristique senectus et netus and malesuada famesa augue suscipit, luctus at neque purus neque dolor primis. Nemo sodales ipsam egestas volute turpis a dolores aliquam quaerat sodales sapien congue augue gravida laoreet turpis urna augue, viverra a augue eget, dictum dictum tempor diam pulvinar
                  </p>

                  <h3 className="font-rouge-script text-2xl text-gray-900 mb-4">Egestas volutpat egestas</h3>

                  <p className="text-gray-600 font-inter leading-relaxed mb-8">
                    In at mauris vel nisl convallis porta at vitae dui. Nam lacus ligula, vulputate molestie bibendum quis, aliquet elementum massa. Vestibulum ut sagittis odio. Ac massa lorem. Fusce eu cursus est. Fusce non nulla vitae massa placerat vulputate vel a purus. Aliqum mullam blandit tempor sapien gravida donec
                  </p>

                  {/* Quote */}
                  <blockquote className="bg-gray-50 border-l-4 border-[#efa494] p-6 mb-8 italic">
                    <p className="text-gray-700 font-inter text-lg">
                      &ldquo;Lorem ipsum dolor sit amet, lectus laoreet impedit gestas. Aenean magna ligula eget dolor suscipit egestas viverra dolor iaculis luctus magna&rdquo;
                    </p>
                  </blockquote>

                  <p className="text-gray-600 font-inter leading-relaxed mb-8">
                    Maecenas gravida porttitor nunc, quis vehicula magna luctus tempor. Quisque laoreet turpis urna augue, viverra a augue eget, dictum tempor diam. Sed pulvinar consectetur imperdiet dui varius viverra. Sapien justo massa lorem. Fusce eu cursus nulla vitae massa a placerat purus.
                  </p>

                  {/* Video */}
                  <div className="relative mb-8">
                    <Image 
                      src="/api/placeholder/600/400" 
                      alt="Video thumbnail"
                      width={600}
                      height={400}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle className="w-16 h-16 text-white opacity-80 hover:opacity-100 transition-opacity cursor-pointer" />
                    </div>
                  </div>

                  <h3 className="font-rouge-script text-2xl text-gray-900 mb-4">
                    Praesent aliquet tempus<br />
                    (tempor gravida ipsum as an example)
                  </h3>

                  <ul className="space-y-4 mb-8">
                    <li className="text-gray-600 font-inter leading-relaxed">
                      Donec dolor magna, suscipit in magna dignissim, porttitor hendrerit diam. Nunc gravida ultrices felis eget faucibus. Praesent aliquet tempus, blandit posuere ligula varius
                    </li>
                    <li className="text-gray-600 font-inter leading-relaxed">
                      Quaerat sodales sapien undo euismod purus blandit velna vitae auctor a congue magna tempor sapien eget gravida laoreet turpis urna augue, viverra a augue eget, dictum tempor diam pulvinar consectetur purus efficitur ipsum primis in cubilia laoreet augue donec
                    </li>
                    <li className="text-gray-600 font-inter leading-relaxed">
                      Fringilla risus nec, luctus mauris orci auctor euismod purus pretium purus pretium ligula rutrum tempor mullam blandit tempor sapien and gravida donec ipsum at justo
                    </li>
                  </ul>

                  <p className="text-gray-600 font-inter leading-relaxed mb-8">
                    Sagittis congue augue egestas volutpat egestas magna suscipit egestas magna ipsum vitae purus efficitur ipsum primis in cubilia laoreet augue egestas luctus donec diam. Curabitur ac dapibus libero. Mauris donec ociis a neque. Phasellus blandit tristique justo ut aliquam
                  </p>
                </div>

                {/* Tags and Share */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
                    {tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-pink-100 hover:text-[#efa494] transition-colors cursor-pointer font-inter">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
                    <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
                    <Bookmark className="w-5 h-5 text-gray-400 hover:text-[#efa494] cursor-pointer transition-colors" />
                  </div>
                </div>

                {/* Author Bio */}
                <div className="flex items-center space-x-4 mt-8 p-6 bg-gray-50 rounded-lg">
                  <Image 
                    src="/api/placeholder/80/80" 
                    alt="Author"
                    width={80}
                    height={80}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <p className="text-sm text-gray-500 font-inter">Published by</p>
                    <h5 className="font-rouge-script text-lg text-gray-900">Jessica Pead</h5>
                    <p className="text-gray-600 font-inter text-sm">
                      Lorem ipsum dolor sit amet, consectetur elit eiusmod tempor at sapien dolore and incidide undo labore dolore incididunt and labore turpis vitae raesent varius efficitur ipsum primis cubilia laoreet augue egestas
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">Follow</Button>
                  </div>
                </div>

                {/* Related Posts */}
                <div className="mt-12">
                  <h3 className="font-rouge-script text-2xl text-gray-900 mb-6">Related Posts</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2].map((i) => (
                      <div key={i} className="bg-gray-50 rounded-lg overflow-hidden">
                        <Image 
                          src="/api/placeholder/300/200" 
                          alt="Related post"
                          width={300}
                          height={200}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-4">
                          <span className="text-sm text-[#efa494] font-inter">Massage</span>
                          <h4 className="font-rouge-script text-gray-900 mt-1">
                            Quaerat neque purus ipsum neque dolor primis libero eiusmod
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comments Section */}
                <div className="mt-12">
                  <h3 className="font-rouge-script text-2xl text-gray-900 mb-6">Comments (3)</h3>
                  
                  <div className="space-y-6 mb-8">
                    {comments.map((comment) => (
                      <CommentComponent key={comment.id} comment={comment} />
                    ))}
                  </div>

                  {/* Comment Form */}
                  <div className="border-t border-gray-200 pt-8">
                    <h4 className="font-rouge-script text-xl text-gray-900 mb-4">Leave a Comment</h4>
                    <p className="text-gray-600 font-inter mb-6">Your email address will not be published. Required fields are marked *</p>
                    
                    <form onSubmit={handleCommentSubmit} className="space-y-6">
                      <div>
                        <label className="block text-gray-700 font-inter mb-2">Add Comment *</label>
                        <Textarea
                          placeholder="Enter Your Comment Here* ..."
                          value={newComment.message}
                          onChange={(e) => setNewComment({ ...newComment, message: e.target.value })}
                          rows={6}
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-gray-700 font-inter mb-2">Name*</label>
                          <Input
                            type="text"
                            placeholder="Enter Your Name*"
                            value={newComment.name}
                            onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                            required
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-700 font-inter mb-2">Email*</label>
                          <Input
                            type="email"
                            placeholder="Enter Your Email*"
                            value={newComment.email}
                            onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <Button type="submit" className="bg-[#efa494] hover:bg-pink-700 text-white">
                        Post Comment
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.article>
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