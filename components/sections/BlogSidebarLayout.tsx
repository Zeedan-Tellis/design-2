'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogSidebar from './BlogSidebar'
import { blogPosts } from '@/lib/blogData'

interface BlogSidebarLayoutProps {
  className?: string
}

export default function BlogSidebarLayout({ className = "" }: BlogSidebarLayoutProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 4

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
    <section id="blog-page" className={`bg-color-01 wide-100 blog-page-section division ${className}`}>
      <div className="container">
        <div className="row">

          {/* BLOG POSTS HOLDER */}
          <div className="col-lg-8">
            <div className="posts-holder pr-30">

              {currentPosts.map((post) => (
                <div key={post.id} className="blog-post">

                  {/* BLOG POST IMAGE */}
                  {post.isVideo ? (
                    <div className="info-video text-center">
                      <div className="video-preview">
                        <a className="video-popup1" href={post.videoUrl}>
                          {/* Play Icon */}
                          <div className="video-btn bg-color-09">
                            <div className="video-block-wrapper"><i className="fas fa-play"></i></div>
                          </div>
                          {/* Preview Image */}
                          <Image className="img-fluid" src={post.image} alt="video-preview" width={800} height={400} />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="blog-post-img">
                      <Image
                        className="img-fluid"
                        src={post.image}
                        alt="blog-post-image"
                        width={800}
                        height={400}
                        style={{
                          objectFit: 'cover',
                          width: '100%',
                          height: '400px'
                        }}
                      />
                    </div>
                  )}

                  {/* BLOG POST TITLE */}
                  <div className="blog-post-txt">
                    {/* Post Data */}
                    <span className="txt-color-06">{post.category}</span>

                    {/* Post Link */}
                    <h5 className="h5-md txt-color-01">
                      <Link href={`/blog/post/${post.id}`}>{post.title}</Link>
                    </h5>

                    {/* Post Text */}
                    <p className="txt-color-05">{post.content}</p>

                    {/* Post Author */}
                    <p className="post-author txt-color-01">{post.author} - {post.date}</p>
                  </div>

                </div>
              ))}

              {/* BLOG PAGE PAGINATION */}
              <div className="blog-page-pagination b-top">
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

          {/* SIDEBAR */}
          <BlogSidebar />

        </div>
      </div>
    </section>
  )
}