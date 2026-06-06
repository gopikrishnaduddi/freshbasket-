'use client';

import { ProductCard } from './product-card';
import { ProductGridSkeleton } from '@/components/ui/skeleton';
import type { Product } from '@/types/database';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

export function ProductGrid({
  products,
  isLoading = false,
  columns = 5,
  className,
}: ProductGridProps) {
  if (isLoading) {
    return <ProductGridSkeleton count={columns * 2} />;
  }

  const gridClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
  };

  return (
    <div className={`grid gap-3 sm:gap-4 ${gridClasses[columns]} ${className || ''}`}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
