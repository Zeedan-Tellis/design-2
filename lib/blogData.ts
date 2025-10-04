interface BlogPostData {
     id: number
     title: string
     category: string
     content: string
     author: string
     date: string
     image: string
     height: 'small' | 'medium' | 'large'
   }

export const blogPosts: BlogPostData[] = [
  {
    id: 1,
    title: "Quaerat neque purus ipsum neque dolor primis libero",
    category: "Skincare",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Stacey Richardson",
    date: "Oct 07, 2020",
    image: "/images/blog/img-01.jpg",
    height: 'medium'
  },
  {
    id: 2,
    title: "Tempor blandit sapien at gravida donec ipsum",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jennifer Harper",
    date: "Oct 02, 2020",
    image: "/images/blog/img-12.jpg",
    height: 'large'
  },
  {
    id: 3,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Aromatherapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Stacey Richardson",
    date: "Sep 22, 2020",
    image: "/images/blog/img-06.jpg",
    height: 'small'
  },
  {
    id: 4,
    title: "Massa placerat bibendum and purus aliquet elementum",
    category: "Herbal Care",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Rodney Stratton",
    date: "Sep 14, 2020",
    image: "/images/blog/img-11.jpg",
    height: 'medium'
  },
  {
    id: 5,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jane Smith",
    date: "Sep 03, 2020",
    image: "/images/blog/img-15.jpg",
    height: 'large'
  },
  {
    id: 6,
    title: "Maecenas gravida at porttitor vehicula magna luctus tempor. Quisque vel laoreet",
    category: "Facials",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Rodney Stratton",
    date: "Aug 19, 2020",
    image: "/images/blog/img-16.jpg",
    height: 'small'
  },
  {
    id: 7,
    title: "Mauris donec ociis et magnis sapien etiam sapien sagittis",
    category: "Hydrotherapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta assa placerat purus bibendum quis vehicula aliquet...",
    author: "Jessica Pead",
    date: "Aug 08, 2020",
    image: "/images/blog/img-13.jpg",
    height: 'medium'
  },
  {
    id: 8,
    title: "Neque dolor primis a libero tempus an impedit tempor",
    category: "Massage Therapy",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Jessica Pead",
    date: "July 27, 2020",
    image: "/images/blog/img-02.jpg",
    height: 'small'
  },
  {
    id: 9,
    title: "Quisque sapien justo aliquet non molestie gravida donec",
    category: "Skin Care",
    content: "Quaerat neque purus ipsum neque dolor primis libero tempus impedit tempor at blandit sapien gravida donec ipsum undo porta justo...",
    author: "Margaret Lewis",
    date: "Aug 02, 2020",
    image: "/images/blog/img-14.jpg",
    height: 'large'
  },
]