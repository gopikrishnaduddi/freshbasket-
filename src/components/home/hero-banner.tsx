'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Truck, Shield, Leaf, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-charcoal-950 dark:via-charcoal-900 dark:to-charcoal-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
            >
              <span className="inline-block h-2 w-2 animate-pulse-soft rounded-full bg-primary-500" />
              Delivering fresh since 2024
            </motion.div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-surface-900 dark:text-white sm:text-5xl lg:text-6xl">
              Fresh groceries,
              <br />
              <span className="gradient-text">delivered in</span>
              <br />
              <span className="gradient-text">minutes.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg text-surface-500 dark:text-surface-400">
              Shop from thousands of fresh vegetables, fruits, dairy, and
              everyday essentials. Quality guaranteed with every order.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/shop">
                <Button size="xl" className="gap-2 shadow-lg shadow-primary-500/25">
                  Start Shopping
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/offers">
                <Button variant="outline" size="xl">
                  View Offers
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              {[
                { icon: Truck, text: 'Free Delivery' },
                { icon: Clock, text: '30 Min Delivery' },
                { icon: Leaf, text: '100% Fresh' },
                { icon: Shield, text: 'Quality Assured' },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-surface-600 dark:text-surface-400"
                >
                  <item.icon size={16} className="text-primary-500" />
                  {item.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto h-[480px] w-[480px]">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-200/40 to-accent-200/40 blur-3xl dark:from-primary-900/20 dark:to-accent-900/20" />
              <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-primary-200/50 dark:border-primary-800/30" />
              <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-primary-300/30 dark:border-primary-700/20" />

              {/* Floating product emojis */}
              {[
                { emoji: '🥦', top: '10%', left: '15%', delay: 0 },
                { emoji: '🍎', top: '5%', left: '65%', delay: 0.2 },
                { emoji: '🥕', top: '35%', left: '85%', delay: 0.4 },
                { emoji: '🍋', top: '70%', left: '80%', delay: 0.6 },
                { emoji: '🥛', top: '80%', left: '30%', delay: 0.8 },
                { emoji: '🧅', top: '50%', left: '5%', delay: 1 },
                { emoji: '🍅', top: '20%', left: '40%', delay: 0.3 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + item.delay, type: 'spring' }}
                  className="absolute"
                  style={{ top: item.top, left: item.left }}
                >
                  <motion.span
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="block text-5xl drop-shadow-lg sm:text-6xl"
                  >
                    {item.emoji}
                  </motion.span>
                </motion.div>
              ))}

              {/* Central basket */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl"
              >
                🧺
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          className="w-full fill-white dark:fill-charcoal-950"
          preserveAspectRatio="none"
        >
          <path d="M0,20 C240,60 480,0 720,30 C960,60 1200,10 1440,40 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}

export function FeaturesStrip() {
  const features = [
    { icon: Truck, title: 'Free Delivery', desc: 'Orders above ₹499' },
    { icon: Clock, title: '30 Min Delivery', desc: 'Lightning fast' },
    { icon: Leaf, title: '100% Fresh', desc: 'Quality guaranteed' },
    { icon: Shield, title: 'Secure Payments', desc: 'COD available' },
  ];

  return (
    <section className="border-y border-surface-100 bg-white py-6 dark:border-surface-800 dark:bg-charcoal-950">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                <feature.icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-surface-900 dark:text-white">
                  {feature.title}
                </p>
                <p className="text-xs text-surface-400 dark:text-surface-500">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
