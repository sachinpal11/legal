import React from 'react';
import BlogCard from './BlogCard';

const BlogSection = () => {
  const blogs = [
    {
      title: "What to do if teammates do not appreciate you?",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop",
      date: "7 OCTOBER 2024",
      likes: "04"
    },
    {
      title: "Getting a consultant is the best decision.",
      image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=600&auto=format&fit=crop",
      date: "7 OCTOBER 2024",
      likes: "04"
    },
    {
      title: "Research and strategy are vital for the market.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=600&auto=format&fit=crop",
      date: "7 OCTOBER 2024",
      likes: "03"
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-12">
          <p className="text-[#c9a84c] text-[13px] tracking-[0.05em] font-sans mb-2 font-normal">
            Our news and blog
          </p>
          <h2 className="font-serif text-[42px] text-[#1a2e3b] text-center leading-[1.1]">
            Updated{' '}
            <span 
              className="italic font-bold" 
              style={{ borderBottom: '3px solid #1a2e3b', paddingBottom: '4px' }}
            >
              latest news
            </span>
          </h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
