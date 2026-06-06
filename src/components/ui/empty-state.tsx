'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ShoppingBag, Heart, Search, Package } from 'lucide-react';
import { Button } from './button';
import Link from 'next/link';

export interface EmptyStateProps {
  type?: 'cart' | 'wishlist' | 'search' | 'orders' | 'generic';
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const icons = {
  cart: ShoppingBag,
  wishlist: Heart,
  search: Search,
  orders: Package,
  generic: ShoppingBag,
};

const iconColors = {
  cart: 'text-primary-400',
  wishlist: 'text-red-400',
  search: 'text-blue-400',
  orders: 'text-accent-400',
  generic: 'text-surface-400',
};

export function EmptyState({
  type = 'generic',
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  icon,
  action,
  className,
}: EmptyStateProps) {
  const Icon = icons[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'flex flex-col items-center justify-center py-16 text-center',
        className
      )}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className={cn(
          'mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-surface-100 dark:bg-surface-800',
          !icon && iconColors[type]
        )}
      >
        {icon || <Icon size={40} />}
      </motion.div>

      <h3 className="mb-2 font-display text-xl font-bold text-surface-900 dark:text-white">
        {title}
      </h3>

      {description && (
        <p className="mb-6 max-w-sm text-sm text-surface-500 dark:text-surface-400">
          {description}
        </p>
      )}

      {action}

      {(actionLabel && actionHref) && (
        <Link href={actionHref}>
          <Button>{actionLabel}</Button>
        </Link>
      )}

      {(actionLabel && onAction && !actionHref) && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </motion.div>
  );
}
