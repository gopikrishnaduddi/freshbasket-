'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Package, ChevronRight, Clock, Truck, CheckCircle, XCircle, Box, ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Breadcrumb } from '@/components/ui/breadcrumb';

const statusConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  pending: { color: 'warning', icon: Clock, label: 'Pending' },
  confirmed: { color: 'info', icon: CheckCircle, label: 'Confirmed' },
  packed: { color: 'info', icon: Box, label: 'Packed' },
  shipped: { color: 'info', icon: Truck, label: 'Shipped' },
  out_for_delivery: { color: 'accent', icon: Truck, label: 'Out for Delivery' },
  delivered: { color: 'success', icon: CheckCircle, label: 'Delivered' },
  cancelled: { color: 'danger', icon: XCircle, label: 'Cancelled' },
};

// Demo orders
const demoOrders = [
  {
    id: '1',
    order_number: 'FB00012345',
    status: 'delivered',
    payment_method: 'cod',
    total: 567,
    created_at: '2025-01-15T10:30:00Z',
    items: [
      { name: 'Fresh Spinach', qty: 2, price: 25 },
      { name: 'Amul Butter', qty: 1, price: 49 },
      { name: 'India Gate Rice', qty: 1, price: 399 },
    ],
  },
  {
    id: '2',
    order_number: 'FB00012389',
    status: 'out_for_delivery',
    payment_method: 'cod',
    total: 358,
    created_at: '2025-01-20T14:00:00Z',
    items: [
      { name: 'Banana (Robusta)', qty: 2, price: 39 },
      { name: 'Tata Tea Gold', qty: 1, price: 219 },
      { name: 'Potato (Aloo)', qty: 2, price: 35 },
    ],
  },
  {
    id: '3',
    order_number: 'FB00012412',
    status: 'pending',
    payment_method: 'cod',
    total: 229,
    created_at: '2025-01-22T08:15:00Z',
    items: [
      { name: 'Paneer', qty: 1, price: 79 },
      { name: 'Amul Milk', qty: 3, price: 27 },
      { name: 'Fresh Curd', qty: 2, price: 30 },
    ],
  },
];

export default function OrdersPage() {
  if (demoOrders.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'My Orders' }]} />
        <EmptyState
          icon={<Package size={64} />}
          title="No orders yet"
          description="Once you place an order, it will appear here."
          action={<Link href="/shop"><Button>Start Shopping</Button></Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'My Orders' }]} />
      <h1 className="mt-6 font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">My Orders</h1>

      <div className="mt-8 space-y-4">
        {demoOrders.map((order, i) => {
          const status = statusConfig[order.status] || statusConfig.pending;
          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="overflow-hidden rounded-2xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-charcoal-800"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-surface-100 px-5 py-3 dark:border-surface-700">
                <div>
                  <p className="text-xs text-surface-400">Order #{order.order_number}</p>
                  <p className="text-xs text-surface-400">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
                <Badge variant={status.color as 'success' | 'warning' | 'danger' | 'info'} className="gap-1">
                  <status.icon size={12} />
                  {status.label}
                </Badge>
              </div>

              {/* Items */}
              <div className="px-5 py-3">
                <div className="space-y-2">
                  {order.items.map((item, j) => (
                    <div key={j} className="flex items-center justify-between text-sm">
                      <span className="text-surface-600 dark:text-surface-400">
                        {item.name} <span className="text-surface-400">× {item.qty}</span>
                      </span>
                      <span className="font-medium text-surface-900 dark:text-white">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-surface-100 bg-surface-50 px-5 py-3 dark:border-surface-700 dark:bg-surface-800/30">
                <div className="text-sm">
                  <span className="text-surface-400">Total: </span>
                  <span className="font-bold text-surface-900 dark:text-white">₹{order.total}</span>
                  <span className="ml-2 text-xs text-surface-400">• {order.payment_method.toUpperCase()}</span>
                </div>
                <Link href={`/orders/${order.id}`} className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400">
                  Details <ChevronRight size={14} />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
