import React from 'react';
import { useShop } from '../../context/ShopContext';
import { blogPosts } from '../../data/content';
import { BlogPost } from '../../types';
import { Calendar, Clock, ArrowRight, BookOpen, Home, ChevronRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { setCurrentPage, setSelectedBlogPost } = useShop();

  const handleReadArticle = (post: BlogPost) => {
    setSelectedBlogPost(post);
    setCurrentPage('blog-detail');
  };

  return (
    <div id="blog-catalog-page" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-neutral-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-neutral-500">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-neutral-900">Living Journal & Design Guides</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#EEDFCB] text-[#A87445] text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-4 h-4 text-[#C28E5C]" />
            <span>GharHaus Interior Living Journal</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900">
            Furniture Guides, Styling & Wood Care
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            Expert decorating tips, seasonal wood maintenance for Pakistan's climate, and layout guides for modern apartments and houses.
          </p>
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => handleReadArticle(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-200/80 hover:border-[#C28E5C] transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold bg-neutral-900/80 backdrop-blur-sm text-white">
                    {post.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-lg text-neutral-900 group-hover:text-[#A87445] transition-colors leading-snug mb-2">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                <span className="font-medium text-neutral-500">By {post.author}</span>
                <span className="font-bold text-[#A87445] group-hover:text-[#8C5D33] flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
