'use client';

import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  className?: string;
}

export function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 0,
  max = 99,
  size = 'md',
  className,
}: QuantitySelectorProps) {
  const sizeClasses = {
    sm: 'h-7 text-xs',
    md: 'h-9 text-sm',
  };

  const btnClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
  };

  return (
    <AnimatePresence mode="wait">
      {quantity === 0 ? (
        <motion.button
          key="add"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onIncrease}
          className={cn(
            'flex items-center justify-center rounded-xl border-2 border-primary-500 font-semibold text-primary-600 transition-all hover:bg-primary-500 hover:text-white dark:text-primary-400 dark:hover:bg-primary-500 dark:hover:text-white',
            sizeClasses[size],
            size === 'sm' ? 'px-4' : 'px-5',
            className
          )}
        >
          ADD
        </motion.button>
      ) : (
        <motion.div
          key="controls"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'flex items-center gap-0 overflow-hidden rounded-xl border-2 border-primary-500 bg-primary-500',
            className
          )}
        >
          <button
            onClick={onDecrease}
            disabled={quantity <= min}
            className={cn(
              'flex items-center justify-center text-white transition-colors hover:bg-primary-600 disabled:opacity-40',
              btnClasses[size]
            )}
          >
            <Minus size={size === 'sm' ? 14 : 16} />
          </button>
          <motion.span
            key={quantity}
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn(
              'flex min-w-[2rem] items-center justify-center font-bold text-white',
              sizeClasses[size]
            )}
          >
            {quantity}
          </motion.span>
          <button
            onClick={onIncrease}
            disabled={quantity >= max}
            className={cn(
              'flex items-center justify-center text-white transition-colors hover:bg-primary-600 disabled:opacity-40',
              btnClasses[size]
            )}
          >
            <Plus size={size === 'sm' ? 14 : 16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
