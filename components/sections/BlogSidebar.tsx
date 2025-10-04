'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface BlogSidebarProps {
  className?: string
}

export default function BlogSidebar({ className = "" }: BlogSidebarProps) {
  return (
    <aside id="sidebar" className={`col-lg-4 ${className}`}>
      {/* SEARCH WIDGET */}
      <div className="sidebar-widget search-widget mb-50">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Search</h5>

        {/* Form */}
        <form name="searchForm" className="search-form">
          <input
            type="text"
            name="search"
            className="form-control"
            placeholder="Type keywords..."
            autoComplete="off"
          />
        </form>

      </div>

      {/* CATEGORIES WIDGET */}
      <div className="sidebar-widget mb-50">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Categories</h5>

        {/* Categories List */}
        <ul className="blog-category-list txt-color-05 clearfix">
          <li><a href="#">Massage Therapy</a> <span>(9)</span></li>
          <li><a href="#">Body Treatments</a> <span>(5)</span></li>
          <li><a href="#">Aromatherapy</a> <span>(13)</span></li>
          <li><a href="#">Herbal Care</a> <span>(12)</span></li>
        </ul>

      </div>

      {/* POPULAR POSTS */}
      <div className="popular-posts sidebar-div mb-50">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Popular Posts</h5>

        <ul className="popular-posts">

          {/* Popular post #1 */}
          <li className="clearfix d-flex align-items-center">

            {/* Image */}
            <Image
              className="img-fluid"
              src="/images/blog/latest-post-1.jpg"
              alt="blog-post-preview"
              width={80}
              height={80}
            />

            {/* Text */}
            <div className="post-summary">
              <a href="single-post.html" className="txt-color-05">Etiam sapien accumsan molestie ante empor ...</a>
              <p className="txt-color-03">43 Comments</p>
            </div>

          </li>

          {/* Popular post #2 */}
          <li className="clearfix d-flex align-items-center">

            {/* Image */}
            <Image
              className="img-fluid"
              src="/images/blog/latest-post-2.jpg"
              alt="blog-post-preview"
              width={80}
              height={80}
            />

            {/* Text */}
            <div className="post-summary">
              <a href="single-post.html" className="txt-color-05">Blandit tempor sapien ipsum, porta justo ...</a>
              <p className="txt-color-03">38 Comments</p>
            </div>

          </li>

          {/* Popular post #3 */}
          <li className="clearfix d-flex align-items-center">

            {/* Image */}
            <Image
              className="img-fluid"
              src="/images/blog/latest-post-3.jpg"
              alt="blog-post-preview"
              width={80}
              height={80}
            />

            {/* Text */}
            <div className="post-summary">
              <a href="single-post.html" className="txt-color-05">Cursus risus laoreet turpis auctor varius ...</a>
              <p className="txt-color-03">29 Comments</p>
            </div>

          </li>
        </ul>

      </div>

      {/* TAGS CLOUD */}
      <div className="tags-cloud sidebar-div mb-50">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Tags Cloud</h5>

        <span className="badge"><a href="#">Massage</a></span>
        <span className="badge"><a href="#">Treatments</a></span>
        <span className="badge"><a href="#">Balance</a></span>
        <span className="badge"><a href="#">Aromatherapy</a></span>
        <span className="badge"><a href="#">Spa</a></span>
        <span className="badge"><a href="#">Hydrotherapy</a></span>
        <span className="badge"><a href="#">Herbal</a></span>
        <span className="badge"><a href="#">Relax</a></span>
        <span className="badge"><a href="#">Wellness</a></span>

      </div>

      {/* INSTAGRAM LINKS */}
      <div className="sidebar-links mb-40">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Instagram</h5>

        {/* Instagram Images */}
        <ul className="sidebar-images text-center clearfix">
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-01.jpg" alt="insta-img" width={100} height={100} /></a></li>
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-02.jpg" alt="insta-img" width={100} height={100} /></a></li>
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-03.jpg" alt="insta-img" width={100} height={100} /></a></li>
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-04.jpg" alt="insta-img" width={100} height={100} /></a></li>
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-05.jpg" alt="insta-img" width={100} height={100} /></a></li>
          <li><a href="#" target="_blank"><Image className="insta-img" src="/images/instagram/img-06.jpg" alt="insta-img" width={100} height={100} /></a></li>
        </ul>

      </div>

      {/* IMAGE WIDGET */}
      <div className="image-widget sidebar-div mb-50">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Image Widget</h5>

        {/* Link */}
        <a href="#"><Image className="img-fluid" src="/images/blog/image-widget.jpg" alt="image-widget" width={300} height={200} /></a>
      </div>

      {/* TEXT WIDGET */}
      <div id="text-widget" className="sidebar-div">

        {/* Title */}
        <h5 className="h5-sm txt-color-01">Text Widget</h5>

        {/* Text */}
        <p className="txt-color-05">Mauris id class aptent taciti nostra, per eget gravida donec enim ipsum porta justo integer
           at velna auctor vitae magna, vitae suscipit
        </p>

      </div>
    </aside>
  )
}