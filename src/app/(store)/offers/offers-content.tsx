'use client';

import { motion } from 'framer-motion';
import { Tag, Copy, CheckCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const coupons = [
  { code: 'FRESH50', description: 'Get ₹50 off on your first order', minOrder: 299, validTill: 'Mar 2025', type: 'fixed' as const, value: 50 },
  { code: 'SAVE20', description: '20% off on orders above ₹500', minOrder: 500, maxDiscount: 200, validTill: 'Feb 2025', type: 'percentage' as const, value: 20 },
  { code: 'VEGGIE10', description: '10% off on all vegetables', minOrder: 200, maxDiscount: 100, validTill: 'Jan 2025', type: 'percentage' as const, value: 10 },
  { code: 'WELCOME100', description: 'Welcome bonus — ₹100 off', minOrder: 499, validTill: 'Jun 2025', type: 'fixed' as const, value: 100 },
  { code: 'SUMMER15', description: 'Summer special — 15% off', minOrder: 399, maxDiscount: 150, validTill: 'Feb 2025', type: 'percentage' as const, value: 15 },
];

const bannerDeals = [
  { title: 'Fresh Vegetables', discount: 'Up to 30% OFF', emoji: '🥬', href: '/category/vegetables', gradient: 'from-green-500 to-emerald-600' },
  { title: 'Mango Season', discount: 'Flat ₹50 OFF', emoji: '🥭', href: '/category/fruits', gradient: 'from-orange-500 to-amber-600' },
  { title: 'Dairy Essentials', discount: '15% OFF', emoji: '🧈', href: '/category/dairy-eggs', gradient: 'from-blue-500 to-indigo-600' },
  { title: 'Snack Attack', discount: 'Buy 2 Get 1 Free', emoji: '🍪', href: '/category/snacks', gradient: 'from-purple-500 to-fuchsia-600' },
];

export function OffersContent() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Coupon ${code} copied!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="mt-8 space-y-10">
      {/* Banner Deals */}
      <div className="grid gap-4 sm:grid-cols-2">
        {bannerDeals.map((deal, i) => (
          <motion.div
            key={deal.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={deal.href}
              className={`group relative block overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl ${deal.gradient}`}
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/80">{deal.title}</p>
                  <p className="mt-1 text-2xl font-bold">{deal.discount}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-white/70">
                    Shop Now <ArrowRight size={12} />
                  </span>
                </div>
                <span className="text-5xl">{deal.emoji}</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Coupon Codes */}
      <div>
        <h2 className="mb-6 font-display text-2xl font-bold text-surface-900 dark:text-white flex items-center gap-2">
          <Tag size={24} className="text-primary-500" />
          Coupon Codes
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coupons.map((coupon, i) => (
            <motion.div
              key={coupon.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className="rounded-2xl border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-charcoal-800"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">
                    {coupon.description}
                  </p>
                  <p className="mt-1 text-xs text-surface-400">
                    Min. order: ₹{coupon.minOrder}
                    {coupon.maxDiscount && ` • Max discount: ₹${coupon.maxDiscount}`}
                  </p>
                </div>
                <span className="rounded-lg bg-primary-100 px-2 py-1 text-xs font-bold text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                  {coupon.type === 'percentage' ? `${coupon.value}%` : `₹${coupon.value}`}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl border-2 border-dashed border-surface-200 bg-surface-50 px-4 py-2.5 dark:border-surface-600 dark:bg-surface-800">
                <span className="font-mono text-sm font-bold tracking-wider text-surface-900 dark:text-white">
                  {coupon.code}
                </span>
                <button
                  onClick={() => copyCode(coupon.code)}
                  className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400"
                >
                  {copiedCode === coupon.code ? (
                    <><CheckCircle size={14} /> Copied!</>
                  ) : (
                    <><Copy size={14} /> Copy</>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs text-surface-400">Valid till {coupon.validTill}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
