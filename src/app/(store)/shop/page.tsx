'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, Grid3X3, LayoutList, ChevronDown } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import type { Product } from '@/types/database';

// Demo products (in production, fetched via React Query from Supabase)
const allProducts: Product[] = [
  { id: '1', name: 'Fresh Spinach (Palak)', slug: 'fresh-spinach-palak', description: '', short_description: 'Rich in iron', category_id: 'c1', subcategory_id: null, price: 30, sale_price: 25, unit: 'bunch', weight: '250g', sku: null, barcode: null, is_organic: true, is_bestseller: true, is_featured: true, rating_avg: 4.5, rating_count: 128, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '2', name: 'Organic Tomatoes', slug: 'organic-tomatoes', description: '', short_description: 'Vine-ripened', category_id: 'c1', subcategory_id: null, price: 45, sale_price: 38, unit: 'kg', weight: '500g', sku: null, barcode: null, is_organic: true, is_bestseller: true, is_featured: false, rating_avg: 4.3, rating_count: 256, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '3', name: 'Potato (Aloo)', slug: 'potato-aloo', description: '', short_description: 'Versatile staple', category_id: 'c1', subcategory_id: null, price: 40, sale_price: 35, unit: 'kg', weight: '1kg', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.4, rating_count: 520, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '4', name: 'Onion (Pyaaz)', slug: 'onion-pyaaz', description: '', short_description: 'Kitchen essential', category_id: 'c1', subcategory_id: null, price: 35, sale_price: 30, unit: 'kg', weight: '1kg', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: false, rating_avg: 4.2, rating_count: 680, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '5', name: 'Banana (Robusta)', slug: 'banana-robusta', description: '', short_description: 'Energy-packed', category_id: 'c2', subcategory_id: null, price: 45, sale_price: 39, unit: 'dozen', weight: '1 dozen', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.6, rating_count: 890, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '6', name: 'Alphonso Mango', slug: 'alphonso-mango', description: '', short_description: 'King of Mangoes', category_id: 'c2', subcategory_id: null, price: 450, sale_price: 399, unit: 'kg', weight: '1kg', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.8, rating_count: 230, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '7', name: 'India Gate Basmati Rice', slug: 'india-gate-basmati-rice', description: '', short_description: 'Premium long-grain', category_id: 'c3', subcategory_id: null, price: 450, sale_price: 399, unit: 'pack', weight: '5kg', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.7, rating_count: 456, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '8', name: 'Amul Taaza Toned Milk', slug: 'amul-taaza-milk', description: '', short_description: 'Fresh milk', category_id: 'c4', subcategory_id: null, price: 30, sale_price: 27, unit: 'pack', weight: '500ml', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.5, rating_count: 1200, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '9', name: 'Amul Butter', slug: 'amul-butter', description: '', short_description: 'Iconic butter', category_id: 'c4', subcategory_id: null, price: 56, sale_price: 49, unit: 'pack', weight: '100g', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: false, rating_avg: 4.7, rating_count: 890, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '10', name: 'Tata Tea Gold', slug: 'tata-tea-gold', description: '', short_description: 'Premium tea', category_id: 'c5', subcategory_id: null, price: 250, sale_price: 219, unit: 'pack', weight: '500g', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.5, rating_count: 890, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '11', name: 'Pure Desi Ghee', slug: 'pure-desi-ghee', description: '', short_description: 'Hand-churned', category_id: 'c3', subcategory_id: null, price: 550, sale_price: 489, unit: 'jar', weight: '500ml', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.8, rating_count: 567, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
  { id: '12', name: 'Paneer (Cottage Cheese)', slug: 'paneer-cottage-cheese', description: '', short_description: 'Fresh paneer', category_id: 'c4', subcategory_id: null, price: 90, sale_price: 79, unit: 'pack', weight: '200g', sku: null, barcode: null, is_organic: false, is_bestseller: true, is_featured: true, rating_avg: 4.6, rating_count: 567, status: 'active', meta_title: null, meta_description: null, tags: null, created_at: '', updated_at: '' },
];

const categories = ['All', 'Vegetables', 'Fruits', 'Groceries', 'Dairy', 'Beverages'];
const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
];

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = allProducts;
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    // Sort
    if (sort === 'price-asc') result = [...result].sort((a, b) => (a.sale_price || a.price) - (b.sale_price || b.price));
    if (sort === 'price-desc') result = [...result].sort((a, b) => (b.sale_price || b.price) - (a.sale_price || a.price));
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating_avg - a.rating_avg);
    return result;
  }, [search, category, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'Shop' }]} />

      {/* Header */}
      <div className="mt-6">
        <h1 className="font-display text-3xl font-bold text-surface-900 dark:text-white">
          All Products
        </h1>
        <p className="mt-1 text-surface-500 dark:text-surface-400">
          {filteredProducts.length} products available
        </p>
      </div>

      {/* Search & Filters Bar */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-surface-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none dark:border-surface-700 dark:bg-charcoal-800 dark:text-white"
            id="shop-search"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600">
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-xl border border-surface-200 bg-white px-4 py-2.5 text-sm font-medium text-surface-600 shadow-sm hover:border-surface-300 dark:border-surface-700 dark:bg-charcoal-800 dark:text-surface-400 sm:hidden"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>

          <div className="relative hidden sm:block">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none rounded-xl border border-surface-200 bg-white py-2.5 pl-4 pr-10 text-sm shadow-sm focus:border-primary-500 focus:outline-none dark:border-surface-700 dark:bg-charcoal-800 dark:text-white"
              id="shop-sort"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-surface-400" />
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              category === cat
                ? 'bg-primary-500 text-white shadow-sm'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-400 dark:hover:bg-surface-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="mt-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search size={48} />}
            title="No products found"
            description="Try adjusting your search or filters to find what you're looking for."
            action={
              <Button variant="outline" onClick={() => { setSearch(''); setCategory('All'); }}>
                Clear Filters
              </Button>
            }
          />
        )}
      </div>
    </div>
  );
}
