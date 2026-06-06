'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PriceTag } from '@/components/ui/price-tag';
import { QuantitySelector } from '@/components/ui/quantity-selector';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/stores/cart-store';
import type { Product } from '@/types/database';

interface ProductCardProps {
  product: Product;
  index?: number;
  className?: string;
}

export function ProductCard({ product, index = 0, className }: ProductCardProps) {
  const { addItem, removeItem, updateQuantity, getItemQuantity } = useCartStore();
  const quantity = getItemQuantity(product.id);
  const primaryImage = product.images?.find((img) => img.is_primary)?.image_url;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-surface-200 bg-white transition-all duration-300 hover:shadow-card-hover dark:border-surface-700/50 dark:bg-charcoal-800',
        className
      )}
    >
      {/* Badges */}
      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
        {product.is_organic && (
          <Badge variant="success" className="gap-1">
            <Leaf size={10} />
            Organic
          </Badge>
        )}
        {product.is_bestseller && (
          <Badge variant="accent">Bestseller</Badge>
        )}
        {product.sale_price && product.sale_price < product.price && (
          <Badge variant="danger">
            {Math.round(((product.price - product.sale_price) / product.price) * 100)}% OFF
          </Badge>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-surface-400 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:text-red-500 dark:bg-charcoal-800/80 dark:hover:bg-charcoal-800"
        id={`wishlist-${product.slug}`}
      >
        <Heart size={16} />
      </button>

      {/* Image */}
      <Link href={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-surface-50 dark:bg-surface-800">
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <ShoppingBag size={40} className="text-surface-300 dark:text-surface-600" />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        {/* Weight/Unit */}
        <span className="text-xs text-surface-400 dark:text-surface-500">
          {product.weight || product.unit}
        </span>

        {/* Name */}
        <Link
          href={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 text-sm font-semibold text-surface-900 transition-colors hover:text-primary-600 dark:text-white dark:hover:text-primary-400"
        >
          {product.name}
        </Link>

        {/* Rating */}
        {product.rating_count > 0 && (
          <div className="mt-1.5 flex items-center gap-1">
            <div className="flex items-center gap-0.5 rounded bg-primary-100 px-1.5 py-0.5 dark:bg-primary-900/30">
              <span className="text-xs font-bold text-primary-700 dark:text-primary-400">
                ★ {product.rating_avg}
              </span>
            </div>
            <span className="text-xs text-surface-400">
              ({product.rating_count})
            </span>
          </div>
        )}

        {/* Price + Add to Cart */}
        <div className="mt-auto flex items-end justify-between pt-3">
          <PriceTag
            price={product.price}
            salePrice={product.sale_price}
            size="sm"
          />
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => addItem(product)}
            onDecrease={() =>
              quantity <= 1
                ? removeItem(product.id)
                : updateQuantity(product.id, quantity - 1)
            }
            size="sm"
          />
        </div>
      </div>
    </motion.div>
  );
}
