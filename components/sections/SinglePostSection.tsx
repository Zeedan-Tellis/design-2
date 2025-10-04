'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import BlogSidebar from './BlogSidebar'

interface SinglePostSectionProps {
  className?: string
}

export default function SinglePostSection({ className = "" }: SinglePostSectionProps) {
  return (
    <>
      {/* SINGLE POST */}
      <section id="single-post" className={`bg-color-01 wide-90 blog-page-section division ${className}`}>
        <div className="container">
          <div className="row">

            {/* POST CONTENT */}
            <div className="col-lg-8">
              <div className="single-blog-post pr-30">

                {/* BLOG POST IMAGE */}
                <div className="blog-post-img">
                  <Image
                    className="img-fluid"
                    src="/images/blog/img-04.jpg"
                    alt="blog-post-image"
                    width={800}
                    height={400}
                  />
                </div>

                {/* SINGLE POST TITLE */}
                <div className="single-post-title">

                  {/* Post Data */}
                  <span className="txt-color-06">Skincare</span>

                  {/* Post Title */}
                  <h5 className="h5-xl txt-color-01">Quaerat neque purus ipsum neque dolor primis libero</h5>

                  {/* Post Author */}
                  <p className="post-author txt-color-01">Jane Smith - Sep 07, 2020</p>

                </div>

                {/* POST TEXT */}
                <div className="single-post-txt">

                  {/* Text */}
                  <p className="txt-color-05">Aliqum  mullam blandit tempor sapien gravida a donec ipsum, at porta justo. Velna
                    vitae auctor congue magna nihil impedit ligula risus. Mauris donec ociis undo magnis sapien etiam sapien sagittis congue tempor a gravida donec enim ipsum porta justo integer at odio velna. Gravida Maecenas
                    porttitor nunc, quis vehicula magna at luctus tempor. Quisque laoreet turpis. Urna augue, viverra a augue
                    eget, dictum tempor diam. Sed pulvinar consectetur nibh, vel imperdiet dui varius viverra. Pellentesque ac
                    massa lorem fusce eu cursus fusce
                  </p>

                  {/* Text */}
                  <p className="txt-color-05">Aliqum  mullam blandit tempor sapien gravida donec ipsum, at porta justo. Velna
                    vitae auctor congue  magna nihil impedit ligula risus. Mauris donec ociis and magnis sapien etiam sapien
                    sem sagittis congue tempor gravida donec enim ipsum porta justo integer at odio velna
                  </p>

                  {/* BLOG POST INNER IMAGES */}
                  <div className="post-inner-img txt-color-05">
                    <div className="row">

                      {/* Inner Image #1 */}
                      <div className="col-md-6 top-img blog-post-img">

                        {/* Image */}
                        <Image
                          className="img-fluid"
                          src="/images/blog/img-01.jpg"
                          alt="blog-post-image"
                          width={400}
                          height={300}
                        />

                        {/* Text */}
                        <p className="p-sm">Maecenas gravida porttitor vehicula magna</p>

                      </div>

                      {/* Inner Image #2 */}
                      <div className="col-md-6 blog-post-img">

                        {/* Image */}
                        <Image
                          className="img-fluid"
                          src="/images/blog/img-02.jpg"
                          alt="blog-post-image"
                          width={400}
                          height={300}
                        />

                        {/* Text */}
                        <p className="p-sm">Gravida porttitor nunc, quis vehicula tempor</p>

                      </div>

                    </div>
                  </div> {/* END INNER IMAGES */}

                  {/* Text */}
                  <p className="txt-color-05">Nulla tincidunt volutpat tincidunt. Pellentesque habitant morbi tristique
                    senectus et netus and malesuada famesa augue suscipit, luctus at neque purus neque dolor primis.
                    Nemo sodales ipsam egestas volute turpis a dolores aliquam quaerat sodales sapien congue augue
                    gravida laoreet turpis urna augue, viverra a augue eget, dictum dictum tempor diam pulvinar
                  </p>

                  {/* Small Title */}
                  <h5 className="h5-md txt-color-01">Egestas volutpat egestas</h5>

                  {/* Text */}
                  <p className="txt-color-05">In at mauris vel nisl convallis porta at vitae dui. Nam lacus ligula, vulputate
                    molestie bibendum quis, aliquet elementum massa. Vestibulum ut sagittis odio. Ac massa lorem. Fusce
                    eu cursus est. Fusce non nulla vitae massa placerat vulputate vel a purus. Aliqum  mullam blandit tempor
                    sapien gravida donec
                  </p>

                  {/* QUOTE */}
                  <div className="quote txt-color-05">
                    <p>"Lorem ipsum dolor sit amet, lectus laoreet impedit gestas. Aenean magna ligula eget dolor
                      suscipit egestas viverra dolor iaculis luctus magna "
                    </p>
                  </div>

                  {/* Text */}
                  <p className="txt-color-05">Maecenas gravida porttitor nunc, quis vehicula magna luctus tempor. Quisque
                    laoreet turpis urna augue, viverra a augue eget, dictum tempor diam. Sed pulvinar consectetur imperdiet
                    dui varius viverra. Sapien justo massa lorem. Fusce eu cursus nulla vitae massa a placerat purus.
                    Sagittis congue augue egestas volutpat egestas magna suscipit egestas magna ipsum vitae purus
                    efficitur ipsum primis in cubilia laoreet augue egestas luctus donec
                  </p>

                  {/* BLOG POST INNER IMAGE */}
                  <div className="post-inner-img">
                    <div className="video-preview">
                      <a className="video-popup1" href="https://www.youtube.com/embed/SZEflIVnhH8">

                        {/* Play Icon */}
                        <div className="video-btn bg-color-09">
                          <div className="video-block-wrapper"><i className="fas fa-play"></i></div>
                        </div>

                        {/* Preview Image */}
                        <Image
                          className="img-fluid"
                          src="/images/blog/img-05.jpg"
                          alt="video-preview"
                          width={800}
                          height={400}
                        />
                      </a>
                    </div>
                  </div>

                  {/* Small Title */}
                  <h5 className="h5-md txt-color-01 mt-50">Praesent aliquet tempus<br />
                    (tempor gravida ipsum as an example)
                  </h5>

                  {/* List */}
                  <ul className="simple-list txt-color-05">

                    <li className="list-item">
                      <p>Donec dolor magna, suscipit in magna dignissim, porttitor hendrerit diam. Nunc gravida ultrices
                        felis eget faucibus. Praesent aliquet tempus, blandit posuere ligula varius
                      </p>
                    </li>

                    <li className="list-item">
                      <p>Quaerat sodales sapien undo euismod purus blandit velna vitae auctor a congue magna tempor sapien
                        eget gravida laoreet turpis urna augue, viverra a augue eget, dictum tempor diam pulvinar consectetur purus efficitur ipsum primis in cubilia laoreet augue donec
                      </p>
                    </li>

                    <li className="list-item">
                      <p>Fringilla risus nec, luctus mauris orci auctor euismod purus pretium purus pretium ligula rutrum
                        tempor mullam blandit tempor sapien and gravida donec ipsum at justo
                      </p>
                    </li>

                  </ul>

                  {/* Text */}
                  <p className="txt-color-05">Sagittis congue augue egestas volutpat egestas magna suscipit egestas magna ipsum vitae
                    purus efficitur ipsum primis in cubilia laoreet augue egestas luctus donec diam. Curabitur ac dapibus libero. Mauris donec ociis a neque. Phasellus blandit tristique justo ut aliquam
                  </p>

                </div> {/* END POST TEXT */}

                {/* SINGLE POST SHARE LINKS */}
                <div className="row post-share-links d-flex align-items-center">

                  {/* POST TAGS */}
                  <div className="col-md-9 col-xl-8 post-tags-list">
                    <span><a href="#">Massage</a></span>
                    <span><a href="#">Spa</a></span>
                    <span><a href="#">Relax</a></span>
                    <span><a href="#">Wellness</a></span>
                  </div>

                  {/* POST SHARE ICONS */}
                  <div className="col-md-3 col-xl-4 post-share-list text-right">
                    <ul className="share-social-icons text-center clearfix txt-color-05">
                      <li><a href="#" className="share-ico ico-facebook"><i className="fab fa-facebook-square"></i></a></li>
                      <li><a href="#" className="share-ico ico-twitter"><i className="fab fa-twitter"></i></a></li>
                      <li><a href="#" className="share-ico ico-like"><i className="far fa-bookmark"></i></a></li>
                    </ul>
                  </div>

                </div> {/* END SINGLE POST SHARE */}

                {/* ABOUT POST AUTHOR */}
                <div className="author-senoff d-flex align-items-center">

                  {/* Avatar */}
                  <Image
                    src="/images/review-author-4.jpg"
                    alt="author-avatar"
                    width={80}
                    height={80}
                  />

                  {/* Text */}
                  <div className="author-senoff-txt">

                    {/* Title */}
                    <p className="p-md txt-color-03">Published by</p>
                    <h5 className="h5-xs txt-color-01">Jessica Pead</h5>
                    <p className="txt-color-05">Lorem ipsum dolor sit amet, consectetur elit eiusmod tempor at sapien dolore
                      and incidide undo labore dolore incididunt and labore turpis vitae raesent varius efficitur ipsum
                      primis cubilia laoreet augue egestas
                    </p>

                    {/* Follow Button */}
                    <div className="author-follow-btn"><a href="#">Follow</a></div>

                  </div>

                </div> {/* END ABOUT POST AUTHOR */}

                {/* OTHER POSTS */}
                <div className="other-posts">

                  {/* Title */}
                  <h5 className="h5-lg txt-color-01">Related Posts</h5>

                  <div className="row">

                    {/* BLOG POST #1 */}
                    <div className="col-md-6">
                      <div className="blog-post">

                        {/* Image */}
                        <Image
                          className="img-fluid"
                          src="/images/blog/img-08.jpg"
                          alt="video-preview"
                          width={400}
                          height={300}
                        />

                        {/* Text */}
                        <div className="blog-post-txt">

                          {/* Post Data */}
                          <span className="txt-color-06">Massage</span>

                          {/* Post Title */}
                          <h6 className="h6-md txt-color-01">
                            <a href="#">Quaerat neque purus ipsum neque dolor primis libero eiusmod</a>
                          </h6>
                        </div>

                      </div>
                    </div>

                    {/* BLOG POST #2 */}
                    <div className="col-md-6">
                      <div className="blog-post">

                        {/* Image */}
                        <Image
                          className="img-fluid"
                          src="/images/blog/img-09.jpg"
                          alt="video-preview"
                          width={400}
                          height={300}
                        />

                        {/* Text */}
                        <div className="blog-post-txt">

                          {/* Post Data */}
                          <span className="txt-color-06">Aromatherapy</span>

                          {/* Post Title */}
                          <h6 className="h6-md txt-color-01">
                            <a href="#">Raesent varius efficitur ipsum and primis cubilia laoreet </a>
                          </h6>
                        </div>

                      </div>
                    </div>

                  </div>

                </div> {/* END OTHER POSTS */}

                {/* POST COMMENTS */}
                <div className="post-comments">

                  {/* Title */}
                  <h5 className="h5-lg txt-color-01">Comments (3)</h5>

                  {/* COMMENT #1 */}
                  <div className="media">

                    {/* Comment-1 Avatar */}
                    <Image
                      className="mr-3"
                      src="/images/post-author-1.jpg"
                      alt="comment-avatar"
                      width={60}
                      height={60}
                    />

                    <div className="media-body">

                      {/* Comment-1 Meta */}
                      <div className="comment-meta">
                        <h6 className="h6-md mt-0 txt-color-01">Thomas</h6>
                        <span className="comment-date txt-color-03">2 days ago&#8194;- </span>
                        <span className="btn-reply"><a href="#leave-comment" className="internal-link"><i className="fas fa-reply"></i> Reply</a></span>
                      </div>

                      {/* Comment-1 Text */}
                      <p className="txt-color-05 mb-40">Etiam sapien sem magna at vitae pulvinar congue augue egestas pretium
                        neque id viverra suscipit egestas magna porta ratione, mollis risus lectus porta rutrum arcu aenean primis in augue luctus neque purus ipsum neque dolor primis purus efficitur ipsum primis in cubilia
                        laoreet augue
                      </p>

                      <hr />

                      {/* COMMENT #2 */}
                      <div className="media">

                        {/* Comment-2 Avatar */}
                        <a href="#" className="pr-3">
                          <Image
                            src="/images/post-author-2.jpg"
                            alt="comment-avatar"
                            width={60}
                            height={60}
                          />
                        </a>

                        <div className="media-body">

                          {/* Comment-2 Meta */}
                          <div className="comment-meta">
                            <h6 className="h6-md mt-0 txt-color-01">David Clark</h6>
                            <span className="comment-date txt-color-03">4 days ago&#8194;- </span>
                            <span className="btn-reply"><a href="#leave-comment" className="internal-link"><i className="fas fa-reply"></i> Reply</a></span>
                          </div>

                          {/* Comment-2 Text */}
                          <p className="txt-color-05">Etiam sapien sem magna at vitae pulvinar congue augue egestas pretium
                            neque viverra suscipit porta ratione, mollis risus lectus porta aliquet lorem purus, quis
                            mollis vitae
                          </p>

                        </div>
                      </div> {/* END COMMENT #2 */}

                    </div>
                  </div> {/* END COMMENT #1 */}

                  <hr />

                  {/* COMMENT #3 */}
                  <div className="media">

                    {/* Comment-4 Avatar */}
                    <Image
                      className="mr-3"
                      src="/images/post-author-3.jpg"
                      alt="comment-avatar"
                      width={60}
                      height={60}
                    />

                    <div className="media-body">

                      {/* Comment-4 Meta */}
                      <div className="comment-meta">
                        <h6 className="h6-md mt-0 txt-color-01">Jasmine</h6>
                        <span className="comment-date txt-color-03">7 days ago&#8194;- </span>
                        <span className="btn-reply"><a href="#leave-comment" className="internal-link"><i className="fas fa-reply"></i> Reply</a></span>
                      </div>

                      {/* Comment-4 Text */}
                      <p className="txt-color-05">Porta ratione, mollis risus lectus porta rutrum arcu aenean primis in augue
                        luctus neque purus ipsum neque dolor primis libero tempus, tempor posuere ligula varius impedit enim tempor vitae pulvinar at congue augue egestas. Praesent aliquet lorem purus, quis mollis nisi laoreet
                      </p>

                    </div>
                  </div> {/* END COMMENT #3 */}

                  <hr />

                </div> {/*END POST COMMENTS */}

                {/* COMMENT FORM */}
                <div id="leave-comment">

                  {/* Title */}
                  <h5 className="h5-lg txt-color-01">Leave a Comment</h5>

                  {/* Text */}
                  <p className="txt-color-05">Your email address will not be published. Required fields are marked *</p>

                  <form name="commentForm" className="row comment-form">

                    <div className="col-md-12 input-message">
                      <p className="txt-color-01">Add Comment *</p>
                      <textarea className="form-control message" name="message" rows={6} placeholder="Enter Your Comment Here* ..." required></textarea>
                    </div>

                    <div className="col-md-12">
                      <p className="txt-color-01">Name*</p>
                      <input type="text" name="name" className="form-control name" placeholder="Enter Your Name*" required />
                    </div>

                    <div className="col-md-12">
                      <p className="txt-color-01">Email*</p>
                      <input type="email" name="email" className="form-control email" placeholder="Enter Your Email*" required />
                    </div>

                    {/* Contact Form Button */}
                    <div className="col-lg-12 form-btn">
                      <button type="submit" className="btn btn-md btn-color-02 tra-02-hover submit">Post Comment</button>
                    </div>

                    {/* Contact Form Message */}
                    <div className="col-md-12 comment-form-msg text-center">
                      <div className="sending-msg"><span className="loading"></span></div>
                    </div>

                  </form>

                </div> {/* END COMMENT FORM */}

              </div>
            </div> {/* END POST CONTENT */}

            {/* SIDEBAR */}
            <BlogSidebar />

          </div> {/* End row */}
        </div> {/* End container */}
      </section> {/* END SINGLE POST */}
    </>
  )
}