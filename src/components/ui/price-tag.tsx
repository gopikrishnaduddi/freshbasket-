import { cn, formatPrice, getDiscountPercentage } from '@/lib/utils';

interface PriceTagProps {
  price: number;
  salePrice?: number | null;
  size?: 'sm' | 'md' | 'lg';
  showDiscount?: boolean;
  className?: string;
}

export function PriceTag({
  price,
  salePrice,
  size = 'md',
  showDiscount = true,
  className,
}: PriceTagProps) {
  const hasDiscount = salePrice != null && salePrice < price;
  const discount = hasDiscount ? getDiscountPercentage(price, salePrice) : 0;

  const sizeClasses = {
    sm: { price: 'text-sm', original: 'text-xs', badge: 'text-[10px] px-1.5 py-0.5' },
    md: { price: 'text-base', original: 'text-sm', badge: 'text-xs px-2 py-0.5' },
    lg: { price: 'text-xl', original: 'text-base', badge: 'text-sm px-2.5 py-1' },
  };

  return (
    <div className={cn('flex items-center gap-2 flex-wrap', className)}>
      <span
        className={cn(
          'font-bold text-surface-900 dark:text-white',
          sizeClasses[size].price
        )}
      >
        {formatPrice(hasDiscount ? salePrice : price)}
      </span>

      {hasDiscount && (
        <>
          <span
            className={cn(
              'text-surface-400 line-through dark:text-surface-500',
              sizeClasses[size].original
            )}
          >
            {formatPrice(price)}
          </span>
          {showDiscount && discount > 0 && (
            <span
              className={cn(
                'rounded-full bg-primary-100 font-semibold text-primary-700 dark:bg-primary-900/30 dark:text-primary-400',
                sizeClasses[size].badge
              )}
            >
              {discount}% OFF
            </span>
          )}
        </>
      )}
    </div>
  );
}
