'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { blogPosts } from '@/lib/blogData'

interface BlogClassicLayoutProps {
  className?: string
}

export default function BlogClassicLayout({ className = "" }: BlogClassicLayoutProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  // Calculate pagination
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost)
  const totalPages = Math.ceil(blogPosts.length / postsPerPage)

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <section id="blog-1" className={`bg-color-01 wide-60 blog-section division ${className}`}>
        <div className="container">
          {/* BLOG POSTS HOLDER */}
          <div className="row">
            {currentPosts.map((post, index) => (
              <div key={post.id} className="col-md-6 col-lg-4">
                <div className="blog-post">
                  {/* BLOG POST IMAGE */}
                  <div className="blog-post-img">
                    <Image
                      className="img-fluid"
                      src={post.image}
                      alt="blog-post-image"
                      width={400}
                      height={300}
                      style={{
                        objectFit: 'cover',
                        width: '100%',
                        height: '250px'
                      }}
                    />
                  </div>

                  {/* BLOG POST TITLE */}
                  <div className="blog-post-txt">
                    {/* Post Data */}
                    <span className="txt-color-06">{post.category}</span>

                    {/* Post Title */}
                    <h5 className="h5-sm txt-color-01">
                      <Link href={`/blog/post/${post.id}`}>{post.title}</Link>
                    </h5>

                    {/* Post Text */}
                    <p className="txt-color-05">{post.content}</p>

                    {/* Post Author */}
                    <p className="post-author txt-color-05">{post.author} - {post.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE PAGINATION */}
      <div className="bg-color-01 page-pagination division">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <nav aria-label="Page navigation">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <i className="fas fa-angle-left"></i>
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                    <li key={pageNumber} className={`page-item ${currentPage === pageNumber ? 'active' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pageNumber)}
                      >
                        {pageNumber}
                        {currentPage === pageNumber && <span className="sr-only">(current)</span>}
                      </button>
                    </li>
                  ))}

                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <i className="fas fa-angle-right"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}