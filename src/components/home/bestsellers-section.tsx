'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/product-card';
import type { Product } from '@/types/database';

// Demo bestseller products (in production, fetched from Supabase)
const demoBestsellers: Product[] = [
  {
    id: 'p1000000-0000-0000-0000-000000000001',
    name: 'Fresh Spinach (Palak)',
    slug: 'fresh-spinach-palak',
    description: 'Farm-fresh spinach leaves',
    short_description: 'Rich in iron',
    category_id: 'c1',
    subcategory_id: null,
    price: 30,
    sale_price: 25,
    unit: 'bunch',
    weight: '250g',
    sku: null,
    barcode: null,
    is_organic: true,
    is_bestseller: true,
    is_featured: true,
    rating_avg: 4.5,
    rating_count: 128,
    status: 'active',
    meta_title: null,
    meta_description: null,
    tags: null,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'p1000000-0000-0000-0000-000000000005',
    name: 'Potato (Aloo)',
    slug: 'potato-aloo',
    description: 'Premium quality potatoes',
    short_description: 'Versatile staple',
    category_id: 'c1',
    subcategory_id: null,
    price: 40,
    sale_price: 35,
    unit: 'kg',
    weight: '1kg',
    sku: null,
    barcode: null,
    is_organic: false,
    is_bestseller: true,
    is_featured: true,
    rating_avg: 4.4,
    rating_count: 520,
    status: 'active',
    meta_title: null,
    meta_description: null,
    tags: null,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'p1000000-0000-0000-0000-000000000012',
    name: 'Banana (Robusta)',
    slug: 'banana-robusta',
    description: 'Fresh yellow bananas',
    short_description: 'Energy-packed',
    category_id: 'c2',
    subcategory_id: null,
    price: 45,
    sale_price: 39,
    unit: 'dozen',
    weight: '1 dozen',
    sku: null,
    barcode: null,
    is_organic: false,
    is_bestseller: true,
    is_featured: true,
    rating_avg: 4.6,
    rating_count: 890,
    status: 'active',
    meta_title: null,
    meta_description: null,
    tags: null,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'p1000000-0000-0000-0000-000000000031',
    name: 'Amul Taaza Toned Milk',
    slug: 'amul-taaza-milk',
    description: 'Pasteurized toned milk',
    short_description: 'Fresh milk',
    category_id: 'c4',
    subcategory_id: null,
    price: 30,
    sale_price: 27,
    unit: 'pack',
    weight: '500ml',
    sku: null,
    barcode: null,
    is_organic: false,
    is_bestseller: true,
    is_featured: true,
    rating_avg: 4.5,
    rating_count: 1200,
    status: 'active',
    meta_title: null,
    meta_description: null,
    tags: null,
    created_at: '',
    updated_at: '',
  },
  {
    id: 'p1000000-0000-0000-0000-000000000035',
    name: 'Amul Butter',
    slug: 'amul-butter',
    description: 'Utterly Butterly Delicious',
    short_description: 'Iconic butter',
    category_id: 'c4',
    subcategory_id: null,
    price: 56,
    sale_price: 49,
    unit: 'pack',
    weight: '100g',
    sku: null,
    barcode: null,
    is_organic: false,
    is_bestseller: true,
    is_featured: true,
    rating_avg: 4.7,
    rating_count: 890,
    status: 'active',
    meta_title: null,
    meta_description: null,
    tags: null,
    created_at: '',
    updated_at: '',
  },
];

export function BestsellersSection() {
  return (
    <section className="py-10 sm:py-14 bg-white dark:bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-accent-500 mb-2">
              <Sparkles size={18} />
              <span className="text-sm font-semibold">Most Popular</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
              Bestsellers
            </h2>
          </div>
          <Link
            href="/shop?sort=bestseller"
            className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 sm:flex"
          >
            View All <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {demoBestsellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop">
            <Button variant="outline" className="gap-2">
              View All Products <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
