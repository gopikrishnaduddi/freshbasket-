'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  LogOut,
  Package,
  MapPin,
  Wallet,
  Bell,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useCartStore } from '@/stores/cart-store';
import { useAuthStore } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/offers', label: 'Offers' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const cartCount = useCartStore((s) => s.getItemCount());
  const { user, isAuthenticated } = useAuthStore();
  const { setSearchOpen, isMobileMenuOpen, setMobileMenuOpen } = useUIStore();

  // Use mounted guard for values that differ between server and client (persisted stores)
  const displayCartCount = mounted ? cartCount : 0;
  const displayIsAuth = mounted ? isAuthenticated : false;

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary-600 px-4 py-2 text-center text-xs font-medium text-white dark:bg-primary-700 sm:text-sm">
        🚚 Free delivery on orders above ₹499 | Use code{' '}
        <span className="font-bold">FRESH50</span> for ₹50 off
      </div>

      {/* Main Header */}
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          isScrolled
            ? 'bg-white/90 shadow-md backdrop-blur-xl dark:bg-charcoal-950/90'
            : 'bg-white dark:bg-charcoal-950'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 lg:px-8">
          {/* Left: Logo + Nav */}
          <div className="flex items-center gap-8">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800 lg:hidden"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5" id="header-logo">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary shadow-sm">
                <span className="text-lg">🥬</span>
              </div>
              <span className="font-display text-xl font-bold text-surface-900 dark:text-white">
                Fresh<span className="text-primary-500">Basket</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 lg:flex" id="main-nav">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary-500"
                      transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
                    />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="rounded-xl p-2.5 text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
              id="search-toggle"
            >
              <Search size={20} />
            </button>

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="hidden rounded-xl p-2.5 text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800 sm:flex"
                id="theme-toggle"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="hidden rounded-xl p-2.5 text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800 sm:flex"
              id="wishlist-link"
            >
              <Heart size={20} />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative rounded-xl p-2.5 text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
              id="cart-link"
            >
              <ShoppingCart size={20} />
              {displayCartCount > 0 && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white animate-scale-in"
                >
                  {displayCartCount > 99 ? '99+' : displayCartCount}
                </span>
              )}
            </Link>

            {/* User */}
            {displayIsAuth ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800"
                  id="user-menu-toggle"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                    {user?.full_name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:inline">
                    {user?.full_name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown size={14} className="hidden sm:block" />
                </button>

                <AnimatePresence>
                  {showUserMenu && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowUserMenu(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-surface-200 bg-white shadow-lg dark:border-surface-700 dark:bg-charcoal-800"
                      >
                        <div className="border-b border-surface-100 px-4 py-3 dark:border-surface-700">
                          <p className="text-sm font-semibold text-surface-900 dark:text-white">
                            {user?.full_name || 'User'}
                          </p>
                          <p className="text-xs text-surface-400">
                            {user?.email}
                          </p>
                        </div>
                        <div className="py-1">
                          {[
                            { href: '/dashboard', icon: User, label: 'Dashboard' },
                            { href: '/orders', icon: Package, label: 'My Orders' },
                            { href: '/dashboard/addresses', icon: MapPin, label: 'Addresses' },
                            { href: '/dashboard/wallet', icon: Wallet, label: 'Wallet' },
                            { href: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
                          ].map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setShowUserMenu(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-surface-600 transition-colors hover:bg-surface-50 dark:text-surface-400 dark:hover:bg-surface-700/50"
                            >
                              <item.icon size={16} />
                              {item.label}
                            </Link>
                          ))}
                          {user?.role === 'admin' && (
                            <Link
                              href="/admin"
                              onClick={() => setShowUserMenu(false)}
                              className="flex items-center gap-3 border-t border-surface-100 px-4 py-2.5 text-sm font-medium text-primary-600 dark:border-surface-700 dark:text-primary-400"
                            >
                              <Package size={16} />
                              Admin Panel
                            </Link>
                          )}
                          <button
                            className="flex w-full items-center gap-3 border-t border-surface-100 px-4 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-50 dark:border-surface-700 dark:hover:bg-red-900/10"
                          >
                            <LogOut size={16} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md"
                id="login-link"
              >
                <User size={16} />
                <span className="hidden sm:inline">Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 left-0 z-30 w-72 bg-white p-6 shadow-xl dark:bg-charcoal-800 lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-lg font-bold text-surface-900 dark:text-white">
                  Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-2 hover:bg-surface-100 dark:hover:bg-surface-700"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                      pathname === link.href
                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400'
                        : 'text-surface-600 hover:bg-surface-50 dark:text-surface-400 dark:hover:bg-surface-800'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
