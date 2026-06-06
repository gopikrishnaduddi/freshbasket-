'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { name: 'Vegetables', slug: 'vegetables', emoji: '🥬', color: 'from-green-400/20 to-green-500/10 dark:from-green-900/30 dark:to-green-800/20', border: 'border-green-200 dark:border-green-800/50' },
  { name: 'Fruits', slug: 'fruits', emoji: '🍎', color: 'from-red-400/20 to-red-500/10 dark:from-red-900/30 dark:to-red-800/20', border: 'border-red-200 dark:border-red-800/50' },
  { name: 'Groceries', slug: 'groceries', emoji: '🛒', color: 'from-amber-400/20 to-amber-500/10 dark:from-amber-900/30 dark:to-amber-800/20', border: 'border-amber-200 dark:border-amber-800/50' },
  { name: 'Dairy & Eggs', slug: 'dairy-eggs', emoji: '🥛', color: 'from-blue-400/20 to-blue-500/10 dark:from-blue-900/30 dark:to-blue-800/20', border: 'border-blue-200 dark:border-blue-800/50' },
  { name: 'Beverages', slug: 'beverages', emoji: '☕', color: 'from-orange-400/20 to-orange-500/10 dark:from-orange-900/30 dark:to-orange-800/20', border: 'border-orange-200 dark:border-orange-800/50' },
  { name: 'Household', slug: 'household', emoji: '🏠', color: 'from-purple-400/20 to-purple-500/10 dark:from-purple-900/30 dark:to-purple-800/20', border: 'border-purple-200 dark:border-purple-800/50' },
  { name: 'Snacks', slug: 'snacks', emoji: '🍪', color: 'from-yellow-400/20 to-yellow-500/10 dark:from-yellow-900/30 dark:to-yellow-800/20', border: 'border-yellow-200 dark:border-yellow-800/50' },
  { name: 'Personal Care', slug: 'personal-care', emoji: '💆', color: 'from-pink-400/20 to-pink-500/10 dark:from-pink-900/30 dark:to-pink-800/20', border: 'border-pink-200 dark:border-pink-800/50' },
];

export function CategoryGrid() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-1 text-surface-500 dark:text-surface-400">
              Browse our fresh collection
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-1 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 sm:flex"
          >
            View All
            <ArrowRight size={14} />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
          {categories.map((category, i) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/category/${category.slug}`}
                className={cn(
                  'group flex flex-col items-center gap-3 rounded-2xl border bg-gradient-to-br p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg sm:p-5',
                  category.color,
                  category.border
                )}
                id={`category-${category.slug}`}
              >
                <motion.span
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="text-4xl sm:text-5xl"
                >
                  {category.emoji}
                </motion.span>
                <span className="text-center text-xs font-semibold text-surface-700 dark:text-surface-300 sm:text-sm">
                  {category.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
