'use client';

import { Heart, ShoppingBag } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function WishlistPage() {
  // In production, fetch from Supabase wishlists table
  const wishlistItems: never[] = [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <h1 className="mt-6 font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
        My Wishlist ❤️
      </h1>

      {wishlistItems.length === 0 ? (
        <EmptyState
          icon={<Heart size={64} />}
          title="Your wishlist is empty"
          description="Save items you love by tapping the heart icon on any product."
          action={
            <Link href="/shop">
              <Button className="gap-2">
                <ShoppingBag size={18} />
                Browse Products
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {/* ProductCards would render here */}
        </div>
      )}
    </div>
  );
}
