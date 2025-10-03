import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HeadingSection from './HeadingSection';

interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

const Blog1 = ({ watermark, title, description }: HeadingSectionProps) => {
  // Sample blog data
  const blogPosts = [
    {
      id: 1,
      category: "Skincare",
      title: "Quaerat neque purus ipsum neque dolor primis libero",
      excerpt: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
      author: "Jane Smith",
      date: "Sep 07, 2020",
      image: "/images/blog/img-01.jpg"
    },
    {
      id: 2,
      category: "Massage Therapy",
      title: "Tempor blandit sapien at gravida donec ipsum",
      excerpt: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
      author: "Wendy T.",
      date: "Aug 31, 2020",
      image: "/images/blog/img-02.jpg"
    },
    {
      id: 3,
      category: "Aromatherapy",
      title: "Neque dolor primis a libero tempus an impedit tempor",
      excerpt: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
      author: "Stacey Richardson",
      date: "Aug 19, 2020",
      image: "/images/blog/img-03.jpg"
    }
  ];

  return (
    <section id="blog-1" className="bg-color-01 wide-60 blog-section division">
      <div className="container">
        {/* SECTION TITLE */}
        <HeadingSection
          watermark={watermark}
          title={title}
          description={description}
        />

        {/* BLOG POSTS HOLDER */}
        <div className="row">
          {blogPosts.map((post) => (
            <div key={post.id} className="col-md-6 col-lg-4 blog-center">
              <div className="blog-post">
                {/* BLOG POST IMAGE */}
                <div className="blog-post-img blog-center">
                  <Image 
                    src={post.image} 
                    alt="blog-post-image"
                    width={400}
                    height={300}
                    className="img-fluid"
                  />
                </div>

                {/* BLOG POST TEXT */}
                <div className="blog-post-txt">
                  {/* Post Data */}
                  <span className="txt-color-06">{post.category}</span>

                  {/* Post Title */}
                  <h5 className="h5-sm txt-color-01">
                    <Link href="single-post.html">{post.title}</Link>
                  </h5>

                  {/* Post Text */}
                  <p className="txt-color-05">{post.excerpt}</p>

                  {/* Post Author */}
                  <p className="post-author txt-color-05">{post.author} - {post.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>	{/* END BLOG POSTS HOLDER */}
      </div>	   {/* End container */}
    </section>	/* END BLOG-1 */
  );
};

export default Blog1;