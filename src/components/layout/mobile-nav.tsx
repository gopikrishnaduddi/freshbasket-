'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, ShoppingCart, Heart, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';
import { useUIStore } from '@/stores/ui-store';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search', action: 'search' },
  { href: '/cart', icon: ShoppingCart, label: 'Cart', showBadge: true },
  { href: '/wishlist', icon: Heart, label: 'Wishlist' },
  { href: '/dashboard', icon: User, label: 'Account' },
];

export function MobileNav() {
  const pathname = usePathname();
  const cartCount = useCartStore((s) => s.getItemCount());
  const { setSearchOpen } = useUIStore();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-200 bg-white/95 backdrop-blur-xl dark:border-surface-800 dark:bg-charcoal-950/95 lg:hidden" id="mobile-nav">
      <div className="flex h-16 items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          const handleClick = item.action === 'search' ? () => setSearchOpen(true) : undefined;

          const content = (
            <div
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 transition-colors',
                isActive
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-surface-400 dark:text-surface-500'
              )}
            >
              <div className="relative">
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {item.showBadge && cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent-500 text-[9px] font-bold text-white"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="mobileNavIndicator"
                  className="absolute -top-px left-3 right-3 h-0.5 rounded-full bg-primary-500"
                  transition={{ type: 'spring', duration: 0.3, bounce: 0.15 }}
                />
              )}
            </div>
          );

          if (handleClick) {
            return (
              <button key={item.href} onClick={handleClick} className="relative flex-1">
                {content}
              </button>
            );
          }

          return (
            <Link key={item.href} href={item.href} className="relative flex-1">
              {content}
            </Link>
          );
        })}
      </div>
      {/* Safe area spacer for iPhone */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
