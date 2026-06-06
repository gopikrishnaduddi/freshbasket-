'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* Left side — Branding */}
      <div className="relative hidden w-1/2 overflow-hidden lg:flex lg:flex-col lg:justify-between gradient-hero p-12">
        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <span className="text-2xl">🥬</span>
            </div>
            <span className="font-display text-2xl font-bold text-white">
              FreshBasket
            </span>
          </Link>
        </motion.div>

        {/* Center content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10"
        >
          <h1 className="font-display text-4xl font-bold leading-tight text-white xl:text-5xl">
            Fresh groceries,
            <br />
            <span className="text-white/80">delivered in minutes.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Shop from thousands of fresh vegetables, fruits, dairy, and everyday
            essentials. Quality guaranteed, always.
          </p>
          <div className="mt-10 flex items-center gap-8">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-white">10K+</p>
              <p className="text-sm text-white/60">Products</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-white">30min</p>
              <p className="text-sm text-white/60">Delivery</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-white">50K+</p>
              <p className="text-sm text-white/60">Happy Customers</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-4 text-sm text-white/50"
        >
          <span>🔒 Secure Authentication</span>
          <span>•</span>
          <span>📧 Email Verified</span>
          <span>•</span>
          <span>🛡️ Data Protected</span>
        </motion.div>
      </div>

      {/* Right side — Form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16 xl:px-24 bg-white dark:bg-charcoal-950">
        {/* Mobile logo */}
        <div className="mb-8 lg:hidden">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
              <span className="text-xl">🥬</span>
            </div>
            <span className="font-display text-xl font-bold text-surface-900 dark:text-white">
              FreshBasket
            </span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full max-w-md mx-auto"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
