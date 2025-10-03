'use client';

import Image from 'next/image';
import Link from 'next/link';
import IsotopeMasonry from '@/components/ui/IsotopeMasonry';

// Masonry blog posts data matching the HTML structure
const masonryBlogPosts = [
  {
    id: 1,
    title: "Quaerat neque purus ipsum neque dolor primis libero",
    category: "Skincare",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Stacey Richardson",
    date: "Oct 07, 2020",
    image: "/images/blog/img-01.jpg",
  },
  {
    id: 2,
    title: "Tempor blandit sapien at gravida donec ipsum",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jennifer Harper",
    date: "Oct 02, 2020",
    image: "/images/blog/img-12.jpg",
  },
  {
    id: 3,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Aromatherapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Stacey Richardson",
    date: "Sep 22, 2020",
    image: "/images/blog/img-06.jpg",
  },
  {
    id: 4,
    title: "Massa placerat bibendum and purus aliquet elementum",
    category: "Herbal Care",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jennifer Harper",
    date: "Sep 03, 2020",
    image: "/images/blog/img-11.jpg",
  },
  {
    id: 5,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jane Smith",
    date: "Sep 14, 2020",
    image: "/images/blog/img-15.jpg",
  },
  {
    id: 6,
    title: "Maecenas gravida at porttitor vehicula magna luctus tempor. Quisque vel laoreet",
    category: "Facials",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Rodney Stratton",
    date: "Aug 19, 2020",
    image: "/images/blog/img-16.jpg",
  },
  {
    id: 7,
    title: "Mauris donec ociis et magnis sapien etiam sapien sagittis",
    category: "Hydrotherapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta assa placerat purus bibendum quis vehicula aliquet...",
    author: "Jessica Pead",
    date: "Aug 08, 2020",
    image: "/images/blog/img-13.jpg",
  },
  {
    id: 8,
    title: "Quisque sapien justo aliquet non molestie gravida donec",
    category: "Skin Care",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Margaret Lewis",
    date: "Aug 02, 2020",
    image: "/images/blog/img-14.jpg",
  },
  {
    id: 9,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jessica Pead",
    date: "July 27, 2020",
    image: "/images/blog/img-02.jpg",
  }
];

interface BlogMasonryLayoutProps {
  className?: string;
  filter?: string;
}

// Helper function to convert category to class name
const getCategoryClass = (category: string) => {
  switch(category.toLowerCase()) {
    case 'skincare':
      return 'skincare';
    case 'massage therapy':
      return 'massage';
    case 'aromatherapy':
      return 'aroma';
    case 'herbal care':
      return 'herbs';
    case 'facials':
      return 'facials';
    case 'hydrotherapy':
      return 'hydrotherapy';
    case 'skin care':
      return 'skincare';
    default:
      return category.toLowerCase().replace(/\s+/g, '-');
  }
};

export default function BlogMasonryLayout({ className = '', filter = '*' }: BlogMasonryLayoutProps) {
  return (
    <div className={className}>
      {/* BLOG POSTS HOLDER */}
      <div className="row">
        <div className="col-md-12 gallery-items-list">
          <IsotopeMasonry 
            className="masonry-wrap grid-loaded" 
            filter={filter}
            itemSelector=".masonry-item"
          >
            {masonryBlogPosts.map((post) => (
              <div 
                key={post.id} 
                className={`masonry-item ${getCategoryClass(post.category)}`}
              >
                <div className="blog-post">
                  {/* BLOG POST IMAGE */}
                  <div className="blog-post-img">
                    <div className="hover-overlay relative overflow-hidden">
                      <Image
                        src={post.image}
                        alt="blog-post-image"
                        width={400}
                        height={300}
                        className="img-fluid w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                  {/* BLOG POST TEXT */}
                  <div className="blog-post-txt p-4">
                    {/* Post Data */}
                    <span className="txt-color-06 text-sm font-medium uppercase tracking-wider mb-2 block">
                      {post.category}
                    </span>
                    {/* Post Title */}
                    <h5 className="h5-sm txt-color-01 text-base font-semibold mb-2">
                      <Link 
                        href={`/blog/post/${post.id}`}
                        className="hover:text-[#efa697] transition-colors no-underline"
                      >
                        {post.title}
                      </Link>
                    </h5>
                    {/* Post Text */}
                    <p className="txt-color-05 text-sm mb-3">
                      {post.content}
                    </p>
                    {/* Post Author */}
                    <p className="post-author txt-color-05 text-xs">
                      {post.author} - {post.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </IsotopeMasonry>
        </div>
      </div>
    </div>
  );
}
