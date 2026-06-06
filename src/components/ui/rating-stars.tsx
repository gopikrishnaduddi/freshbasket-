'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showValue?: boolean;
  showCount?: boolean;
  count?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

export function RatingStars({
  rating,
  maxRating = 5,
  size = 16,
  showValue = false,
  showCount = false,
  count = 0,
  interactive = false,
  onChange,
  className,
}: RatingStarsProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const halfFilled = !filled && i < rating;

          return (
            <button
              key={i}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onChange?.(i + 1)}
              className={cn(
                'transition-transform',
                interactive && 'cursor-pointer hover:scale-110',
                !interactive && 'cursor-default'
              )}
            >
              <Star
                size={size}
                className={cn(
                  filled
                    ? 'fill-yellow-400 text-yellow-400'
                    : halfFilled
                    ? 'fill-yellow-400/50 text-yellow-400'
                    : 'fill-surface-200 text-surface-200 dark:fill-surface-700 dark:text-surface-700'
                )}
              />
            </button>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-surface-700 dark:text-surface-300">
          {rating.toFixed(1)}
        </span>
      )}
      {showCount && count > 0 && (
        <span className="text-sm text-surface-400 dark:text-surface-500">
          ({count})
        </span>
      )}
    </div>
  );
}
