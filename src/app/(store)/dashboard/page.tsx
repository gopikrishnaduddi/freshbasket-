'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, MapPin, Heart, Bell, Wallet, Settings, ChevronRight, LogOut, User, ShoppingBag } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { useAuthStore } from '@/stores/auth-store';

const menuItems = [
  { icon: Package, label: 'My Orders', href: '/orders', description: 'Track and manage your orders', color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
  { icon: MapPin, label: 'My Addresses', href: '/dashboard/addresses', description: 'Manage delivery addresses', color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' },
  { icon: Heart, label: 'Wishlist', href: '/wishlist', description: 'Items you\'ve saved', color: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' },
  { icon: Wallet, label: 'Wallet', href: '/dashboard/wallet', description: 'Balance: ₹0.00', color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' },
  { icon: Bell, label: 'Notifications', href: '/dashboard/notifications', description: 'Order updates & offers', color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
  { icon: Settings, label: 'Account Settings', href: '/dashboard/settings', description: 'Profile & preferences', color: 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400' },
];

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'Dashboard' }]} />

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 overflow-hidden rounded-2xl gradient-hero p-6 text-white"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-2xl font-bold backdrop-blur-sm">
            {user?.full_name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h1 className="font-display text-xl font-bold">{user?.full_name || 'Guest User'}</h1>
            <p className="text-sm text-white/70">{user?.email || 'guest@freshbasket.com'}</p>
            <div className="mt-1 flex items-center gap-3 text-xs text-white/60">
              <span>🏆 {user?.loyalty_points || 0} loyalty points</span>
              <span>•</span>
              <span>💰 ₹{user?.wallet_balance?.toFixed(2) || '0.00'} wallet</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { label: 'Orders', value: '3', icon: ShoppingBag },
          { label: 'Points', value: user?.loyalty_points?.toString() || '0', icon: Package },
          { label: 'Wallet', value: `₹${user?.wallet_balance?.toFixed(0) || '0'}`, icon: Wallet },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="rounded-xl border border-surface-200 bg-white p-4 text-center dark:border-surface-700 dark:bg-charcoal-800"
          >
            <p className="font-display text-xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
            <p className="text-xs text-surface-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Menu Items */}
      <div className="mt-6 space-y-2">
        {menuItems.map((item, i) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          >
            <Link
              href={item.href}
              className="flex items-center gap-4 rounded-xl border border-surface-200 bg-white p-4 transition-all hover:shadow-sm dark:border-surface-700 dark:bg-charcoal-800"
            >
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                <item.icon size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-surface-900 dark:text-white">{item.label}</p>
                <p className="text-xs text-surface-400">{item.description}</p>
              </div>
              <ChevronRight size={16} className="text-surface-300" />
            </Link>
          </motion.div>
        ))}

        {/* Sign Out */}
        <motion.button
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="flex w-full items-center gap-4 rounded-xl border border-red-200 bg-white p-4 text-red-500 transition-all hover:bg-red-50 dark:border-red-800/30 dark:bg-charcoal-800 dark:hover:bg-red-900/10"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-500 dark:bg-red-900/30">
            <LogOut size={20} />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold">Sign Out</p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
