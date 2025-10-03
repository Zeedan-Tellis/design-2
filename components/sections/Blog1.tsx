import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Blog1 = () => {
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
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 relative">
          <h2 className="absolute inset-x-0 -top-17 text-7xl md:text-8xl opacity-40 font-rouge-script text-[#efa494] tra-header">Our Blog</h2>
          <h3 className="text-3xl md:text-4xl mb-10 text-gray-500 relative">Latest News & Events</h3>
          <p className="text-lg text-gray-600">
            Aliquam a augue suscipit, luctus neque purus ipsum neque undo dolor 
            primis libero tempus, blandit a cursus varius at magna tempor
          </p>
        </div>

        {/* Blog Posts Holder */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white overflow-hidden transition duration-300 ">
              {/* Blog Post Image */}
              <div className="h-56 overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  width={400}
                  height={224}
                  className="w-full h-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
              
              {/* Blog Post Text */}
              <div className="p-6">
                {/* Post Category */}
                <span className="text-[#efa494] text-sm font-medium">{post.category}</span>
                
                {/* Post Title */}
                <h5 className="text-xl font-bold text-gray-500 mt-2 mb-3">
                  <Link href={`/blog/${post.id}`} className="hover:text-gray-600 transition duration-300">
                    {post.title}
                  </Link>
                </h5>
                
                {/* Post Text */}
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                
                {/* Post Author */}
                <p className="text-gray-500 text-sm">
                  {post.author} - {post.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog1;