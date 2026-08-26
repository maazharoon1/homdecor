import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { reviewsData } from '../../data/content';
import { RatingStars } from '../Common/RatingStars';
import { Star, CheckCircle2, MessageSquarePlus, Home, ChevronRight } from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { setCurrentPage, showToast } = useShop();
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [reviews, setReviews] = useState(reviewsData);

  const [formAuthor, setFormAuthor] = useState('');
  const [formCity, setFormCity] = useState('Lahore');
  const [formRating, setFormRating] = useState(5);
  const [formProduct, setFormProduct] = useState('Nordic 3-Seater Fabric Sofa');
  const [formComment, setFormComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredReviews =
    filterRating === 'all'
      ? reviews
      : reviews.filter((r) => r.rating === filterRating);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formAuthor || !formComment) return;

    const newR = {
      id: `rev-${Date.now()}`,
      author: formAuthor,
      city: formCity,
      productName: formProduct,
      rating: formRating,
      date: 'Just now',
      comment: formComment,
      verified: true
    };

    setReviews([newR, ...reviews]);
    setIsSubmitted(true);
    showToast('Thank you! Your verified review has been submitted.', 'success');
    setTimeout(() => {
      setIsSubmitted(false);
      setFormAuthor('');
      setFormComment('');
    }, 3000);
  };

  return (
    <div id="customer-reviews-page" className="bg-[#FAF9F6] min-h-screen pb-20">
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
          <span className="font-semibold text-neutral-900">Verified Customer Reviews</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Header Stats */}
        <div className="bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-2xs mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-[#A87445] uppercase tracking-wider">
              Trusted by 10,000+ Pakistani Homes
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-neutral-900 mt-1">
              Customer Experiences & Reviews
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2">
              Real reviews from real homeowners across Lahore, Karachi, Islamabad, Peshawar, Multan, and Faisalabad.
            </p>
          </div>

          <div className="flex items-center gap-6 bg-[#FAF6F0] p-4 sm:p-6 rounded-2xl border border-[#EEDFCB] shrink-0">
            <div className="text-center">
              <span className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 block leading-none">
                4.9
              </span>
              <div className="flex text-amber-400 justify-center my-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[11px] text-neutral-500 font-semibold">
                Overall Satisfaction
              </span>
            </div>
            <div className="border-l border-neutral-300 pl-6 text-xs text-neutral-600 space-y-1">
              <p>✓ 100% Solid Kiln-Dried Wood</p>
              <p>✓ Free Professional Assembly</p>
              <p>✓ Cash on Delivery Available</p>
            </div>
          </div>
        </div>

        {/* Reviews Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Filter & Reviews List */}
          <div className="lg:col-span-8 space-y-6">
            {/* Filter bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => setFilterRating('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterRating === 'all'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white border border-neutral-200 text-neutral-600'
                }`}
              >
                All Ratings ({reviews.length})
              </button>
              {[5, 4].map((star) => (
                <button
                  key={star}
                  onClick={() => setFilterRating(star)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                    filterRating === star
                      ? 'bg-neutral-900 text-white'
                      : 'bg-white border border-neutral-200 text-neutral-600'
                  }`}
                >
                  <span>{star} Stars</span>
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                </button>
              ))}
            </div>

            {/* List */}
            <div className="space-y-4">
              {filteredReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-neutral-200/80 shadow-2xs space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-bold text-sm text-neutral-900">
                          {rev.author}
                        </span>
                        <span className="text-xs text-neutral-400">({rev.city})</span>
                        {rev.verified && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Verified Buyer</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-[#C28E5C] mt-0.5">
                        Purchased: {rev.productName}
                      </p>
                    </div>
                    <span className="text-xs text-neutral-400">{rev.date}</span>
                  </div>

                  <RatingStars rating={rev.rating} size="sm" />

                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Submit Review Form */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-2xs sticky top-24 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#A87445] uppercase tracking-wider">
                <MessageSquarePlus className="w-4 h-4" />
                <span>Write a Review</span>
              </div>
              <h3 className="font-heading font-bold text-base text-neutral-900">
                Share Your GharHaus Experience
              </h3>

              {isSubmitted ? (
                <div className="py-8 text-center text-emerald-700 space-y-2">
                  <CheckCircle2 className="w-12 h-12 mx-auto" />
                  <p className="text-sm font-bold">Review Added Successfully!</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-neutral-700 mb-1">
                      Your Rating *
                    </label>
                    <div className="flex gap-1 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= formRating
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-neutral-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                      placeholder="e.g. Asad Farooq"
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-neutral-700 mb-1">
                      City in Pakistan *
                    </label>
                    <select
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    >
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Islamabad">Islamabad</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Multan">Multan</option>
                      <option value="Sialkot">Sialkot</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-neutral-700 mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formProduct}
                      onChange={(e) => setFormProduct(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-neutral-700 mb-1">
                      Your Detailed Review *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      placeholder="How was the wood craftsmanship, fabric comfort, delivery time?"
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-[#FAF9F6] focus:outline-none focus:border-[#C28E5C] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#C28E5C] hover:bg-[#A87445] text-white font-bold transition-colors shadow-sm"
                  >
                    Post Review
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
