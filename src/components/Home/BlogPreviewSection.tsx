import React from 'react';
import { useShop } from '../../context/ShopContext';
import { blogPosts } from '../../data/content';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export const BlogPreviewSection: React.FC = () => {
  const { setCurrentPage, setSelectedBlogPost } = useShop();

  const previewPosts = blogPosts.slice(0, 3);

  const handleOpenBlog = (post: typeof blogPosts[0]) => {
    setSelectedBlogPost(post);
    setCurrentPage('blog-detail');
  };

  return (
    <section id="homepage-blog-preview" className="py-12 sm:py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A34]">
              Furniture Guides & Pakistani Home Styling
            </h2>
            <div className="w-12 h-1 bg-[#D4A373] mt-2"></div>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              Expert tips on timber care, drawing room dimensions, and color palettes.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage('blog')}
            className="text-sm font-bold text-[#1E3A34] underline decoration-[#D4A373] underline-offset-4 hover:text-[#152924] flex items-center gap-1.5 self-start sm:self-auto group cursor-pointer"
          >
            <span>Read All Guides</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3-Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => handleOpenBlog(post)}
              className="bg-white rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F5F5]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-[#1E3A34] text-white">
                  {post.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-neutral-400 mb-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-neutral-900 group-hover:text-[#1E3A34] transition-colors leading-snug mb-2">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#1E3A34]">
                  <span className="underline decoration-[#D4A373] underline-offset-4">Read Full Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#D4A373]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
