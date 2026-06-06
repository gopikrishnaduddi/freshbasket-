'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-hero p-8 text-center text-white sm:p-12 lg:p-16"
        >
          {/* Decorative */}
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-xl">
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mb-4 inline-block text-4xl"
            >
              📬
            </motion.span>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Get Fresh Deals in Your Inbox
            </h2>
            <p className="mt-3 text-sm text-white/70 sm:text-base">
              Subscribe for exclusive offers, new arrivals, and weekly deals.
              Never miss a bargain!
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex gap-3 mx-auto max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl border-0 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 backdrop-blur-sm focus:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/30"
                id="newsletter-email"
              />
              <Button
                type="submit"
                className="shrink-0 bg-white text-primary-700 hover:bg-white/90 shadow-none"
                size="lg"
                id="newsletter-submit"
              >
                {isSubmitted ? (
                  <CheckCircle size={18} />
                ) : (
                  <Send size={18} />
                )}
              </Button>
            </form>

            {isSubmitted && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-sm text-white/80"
              >
                ✓ Subscribed! Check your inbox for a welcome offer.
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
