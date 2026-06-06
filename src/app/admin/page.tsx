'use client';

import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Users, Package, TrendingUp, ArrowUp, ArrowDown, Clock, AlertTriangle } from 'lucide-react';

const stats = [
  { title: 'Total Revenue', value: '₹1,23,456', change: '+12.5%', trend: 'up', icon: DollarSign, color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' },
  { title: 'Total Orders', value: '156', change: '+8.2%', trend: 'up', icon: ShoppingCart, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' },
  { title: 'Customers', value: '1,234', change: '+5.3%', trend: 'up', icon: Users, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400' },
  { title: 'Active Products', value: '60', change: '-2', trend: 'down', icon: Package, color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
];

const recentOrders = [
  { id: 'FB00012345', customer: 'Rahul Sharma', total: 567, status: 'delivered', time: '2 hours ago' },
  { id: 'FB00012389', customer: 'Priya Patel', total: 358, status: 'out_for_delivery', time: '4 hours ago' },
  { id: 'FB00012412', customer: 'Amit Kumar', total: 229, status: 'pending', time: '5 hours ago' },
  { id: 'FB00012456', customer: 'Sneha Reddy', total: 890, status: 'confirmed', time: '6 hours ago' },
  { id: 'FB00012478', customer: 'Vikram Singh', total: 145, status: 'packed', time: '7 hours ago' },
];

const lowStockItems = [
  { name: 'Organic Tomatoes', stock: 3, threshold: 10 },
  { name: 'Fresh Spinach', stock: 5, threshold: 10 },
  { name: 'Alphonso Mango', stock: 0, threshold: 10 },
  { name: 'Greek Yogurt', stock: 2, threshold: 10 },
];

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  packed: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  shipped: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  out_for_delivery: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Welcome back, Admin! Here&apos;s your store overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-charcoal-800"
          >
            <div className="flex items-center justify-between">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${
                stat.trend === 'up' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {stat.trend === 'up' ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                {stat.change}
              </span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-surface-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-surface-400">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <div className="lg:col-span-2 rounded-2xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-charcoal-800">
          <div className="flex items-center justify-between border-b border-surface-100 px-6 py-4 dark:border-surface-700">
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white">Recent Orders</h2>
            <a href="/admin/orders" className="text-sm text-primary-600 dark:text-primary-400">View All</a>
          </div>
          <div className="divide-y divide-surface-100 dark:divide-surface-700">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between px-6 py-3">
                <div>
                  <p className="text-sm font-medium text-surface-900 dark:text-white">#{order.id}</p>
                  <p className="text-xs text-surface-400">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-surface-900 dark:text-white">₹{order.total}</p>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${statusColors[order.status]}`}>
                    {order.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="rounded-2xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-charcoal-800">
          <div className="flex items-center gap-2 border-b border-surface-100 px-6 py-4 dark:border-surface-700">
            <AlertTriangle size={18} className="text-amber-500" />
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white">Low Stock</h2>
          </div>
          <div className="divide-y divide-surface-100 p-2 dark:divide-surface-700">
            {lowStockItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between px-4 py-3">
                <span className="text-sm text-surface-600 dark:text-surface-400">{item.name}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  item.stock === 0
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                }`}>
                  {item.stock === 0 ? 'Out of Stock' : `${item.stock} left`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
