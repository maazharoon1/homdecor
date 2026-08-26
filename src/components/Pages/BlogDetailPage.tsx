import React from 'react';
import { useShop } from '../../context/ShopContext';
import { blogPosts } from '../../data/content';
import { BlogPost } from '../../types';
import { Calendar, Clock, User, ArrowLeft, Share2, Home, ChevronRight } from 'lucide-react';

export const BlogDetailPage: React.FC = () => {
  const { selectedBlogPost, setCurrentPage, showToast } = useShop();

  const post: BlogPost = selectedBlogPost || blogPosts[0];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!', 'info');
    }
  };

  return (
    <div id="blog-detail-view" className="bg-[#FAF9F6] min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-neutral-200/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs text-neutral-500 overflow-x-auto">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-neutral-900 flex items-center gap-1 shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <button
            onClick={() => setCurrentPage('blog')}
            className="hover:text-neutral-900 shrink-0"
          >
            Journal
          </button>
          <ChevronRight className="w-3 h-3 shrink-0" />
          <span className="font-semibold text-neutral-900 truncate">
            {post.title}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={() => setCurrentPage('blog')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-neutral-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all guides</span>
        </button>

        <article className="bg-white p-6 sm:p-12 rounded-3xl border border-neutral-200/80 shadow-2xs space-y-6">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#FAF6F0] text-[#A87445] border border-[#EEDFCB]">
              {post.category}
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b border-neutral-100 text-xs text-neutral-500">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 font-semibold text-neutral-800">
                  <User className="w-3.5 h-3.5" />
                  <span>{post.author}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <button
                onClick={handleShare}
                className="flex items-center gap-1 hover:text-neutral-900 text-neutral-400"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Guide</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-neutral-100">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Body Content */}
          <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-4 pt-4">
            <p className="text-base font-medium text-neutral-900 leading-relaxed">
              {post.excerpt}
            </p>

            <p>
              When furnishing a home in Pakistan, selecting materials and designs that account for both lifestyle needs and regional climate conditions is essential. Solid wood species such as seasoned Sheesham (Dalbergia sissoo) and Oak have remained the cornerstone of durable Pakistani interiors for generations.
            </p>

            <h3 className="font-heading font-bold text-lg text-neutral-900 pt-4">
              1. Understanding Room Proportions and Traffic Flow
            </h3>
            <p>
              Before purchasing a large 3-seater sofa or 8-person dining table, measure the entry doorways, elevator cabin dimensions, and hallway turnings. In typical Lahore and Karachi townhouses or apartments, leaving at least 30 to 36 inches of clearance between coffee tables and TV consoles ensures seamless everyday movement.
            </p>

            <h3 className="font-heading font-bold text-lg text-neutral-900 pt-4">
              2. Caring for Solid Timber Through Humid Monsoons and Dry Winters
            </h3>
            <p>
              Wood expands in high humidity and contracts during dry central heating or air-conditioned seasons. To preserve the rich luster and finish of GharHaus wood tables and sideboards:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-neutral-600">
              <li>Keep furniture away from direct direct heat vents or continuous sun rays.</li>
              <li>Wipe spills immediately using a microfibre cloth damp with lukewarm water.</li>
              <li>Apply natural beeswax or timber polish once every 6 months to maintain deep grain nourishment.</li>
            </ul>

            <div className="bg-[#FAF6F0] p-6 rounded-2xl border border-[#EEDFCB] my-6">
              <h4 className="font-heading font-bold text-sm text-neutral-900 mb-1">
                GharHaus Craftsmanship Guarantee
              </h4>
              <p className="text-xs text-neutral-600">
                All GharHaus timber components are seasoned in automated kilns to 8-10% moisture content and backed by our 10-Year Solid Wood Warranty against structural splitting.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
