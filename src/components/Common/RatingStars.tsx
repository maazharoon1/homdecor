import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  reviewCount?: number;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  max = 5,
  size = 'sm',
  showNumber = false,
  reviewCount
}) => {
  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className="flex items-center gap-1.5" id={`rating-${rating}`}>
      <div className="flex items-center text-amber-500">
        {Array.from({ length: max }).map((_, index) => {
          const fillLevel = Math.max(0, Math.min(1, rating - index));
          return (
            <span key={index} className="relative inline-block">
              <Star
                className={`${starSizes[size]} text-amber-200 fill-amber-100`}
                strokeWidth={1.5}
              />
              {fillLevel > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden text-amber-500 fill-amber-400"
                  style={{ width: `${fillLevel * 100}%` }}
                >
                  <Star
                    className={`${starSizes[size]} text-amber-500 fill-amber-400`}
                    strokeWidth={1.5}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showNumber && (
        <span className={`font-semibold text-neutral-800 ${textSizes[size]}`}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className={`text-neutral-500 ${textSizes[size]}`}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
};
