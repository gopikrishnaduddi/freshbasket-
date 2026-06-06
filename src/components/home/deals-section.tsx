'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Tag, Timer, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const deals = [
  {
    title: 'Fresh Vegetables',
    discount: 'Up to 30% OFF',
    description: 'Farm-fresh veggies delivered daily',
    emoji: '🥬',
    href: '/category/vegetables',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Seasonal Fruits',
    discount: 'Flat ₹50 OFF',
    description: 'On orders above ₹200',
    emoji: '🥭',
    href: '/category/fruits',
    gradient: 'from-orange-500 to-amber-600',
  },
  {
    title: 'Dairy Delights',
    discount: '15% OFF',
    description: 'Milk, curd, paneer & more',
    emoji: '🧈',
    href: '/category/dairy-eggs',
    gradient: 'from-blue-500 to-indigo-600',
  },
];

export function DealsSection() {
  return (
    <section className="py-10 sm:py-14 bg-surface-50 dark:bg-charcoal-900">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-end justify-between"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-red-500 mb-2">
              <Tag size={18} />
              <span className="text-sm font-semibold">Limited Time</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
              Today&apos;s Best Deals
            </h2>
          </div>
          <Link
            href="/offers"
            className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 sm:flex"
          >
            All Offers <ArrowRight size={14} />
          </Link>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                href={deal.href}
                className={`group relative block overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${deal.gradient}`}
              >
                {/* Decorative */}
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
                <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-white/5" />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-white/80">
                      {deal.title}
                    </p>
                    <p className="mt-1 text-2xl font-bold">{deal.discount}</p>
                    <p className="mt-2 text-sm text-white/70">
                      {deal.description}
                    </p>
                    <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                      Shop Now <ArrowRight size={12} />
                    </div>
                  </div>
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="text-5xl"
                  >
                    {deal.emoji}
                  </motion.span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
