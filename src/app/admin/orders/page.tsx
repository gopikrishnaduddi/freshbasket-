'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Eye, Package, Truck, CheckCircle, XCircle, Clock, Box } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import toast from 'react-hot-toast';

const allStatuses = ['pending', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'] as const;

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' },
  packed: { label: 'Packed', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
  shipped: { label: 'Shipped', color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400' },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' },
  delivered: { label: 'Delivered', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
};

type OrderStatus = typeof allStatuses[number];

interface Order {
  id: string;
  order_number: string;
  customer: string;
  email: string;
  phone: string;
  total: number;
  status: OrderStatus;
  payment_method: string;
  payment_status: string;
  items: number;
  created_at: string;
  address: string;
}

const initialOrders: Order[] = [
  { id: '1', order_number: 'FB00012345', customer: 'Rahul Sharma', email: 'rahul@email.com', phone: '+91 98765 43210', total: 567, status: 'delivered', payment_method: 'cod', payment_status: 'completed', items: 3, created_at: '2025-01-15T10:30:00Z', address: '42 Gandhi Road, Hyderabad 500081' },
  { id: '2', order_number: 'FB00012389', customer: 'Priya Patel', email: 'priya@email.com', phone: '+91 87654 32109', total: 358, status: 'out_for_delivery', payment_method: 'cod', payment_status: 'pending', items: 3, created_at: '2025-01-20T14:00:00Z', address: '15 MG Road, Hyderabad 500003' },
  { id: '3', order_number: 'FB00012412', customer: 'Amit Kumar', email: 'amit@email.com', phone: '+91 76543 21098', total: 229, status: 'pending', payment_method: 'cod', payment_status: 'pending', items: 4, created_at: '2025-01-22T08:15:00Z', address: '8 Jubilee Hills, Hyderabad 500033' },
  { id: '4', order_number: 'FB00012456', customer: 'Sneha Reddy', email: 'sneha@email.com', phone: '+91 65432 10987', total: 890, status: 'confirmed', payment_method: 'cod', payment_status: 'pending', items: 5, created_at: '2025-01-22T09:45:00Z', address: '23 Banjara Hills, Hyderabad 500034' },
  { id: '5', order_number: 'FB00012478', customer: 'Vikram Singh', email: 'vikram@email.com', phone: '+91 54321 09876', total: 145, status: 'packed', payment_method: 'cod', payment_status: 'pending', items: 2, created_at: '2025-01-22T11:20:00Z', address: '56 Secunderabad, Hyderabad 500025' },
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filtered = orders.filter((order) => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = order.order_number.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: newStatus,
              payment_status: newStatus === 'delivered' ? 'completed' : newStatus === 'cancelled' ? 'failed' : o.payment_status,
            }
          : o
      )
    );
    toast.success(`Order status updated to ${statusConfig[newStatus].label}`);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white">Orders</h1>
          <p className="text-sm text-surface-400">{filtered.length} orders found</p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            placeholder="Search by order # or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-surface-200 bg-white py-2.5 pl-9 pr-4 text-sm focus:border-primary-500 focus:outline-none dark:border-surface-700 dark:bg-charcoal-800 dark:text-white"
            id="admin-order-search"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setFilter('all')}
            className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-all ${filter === 'all' ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400'}`}
          >
            All
          </button>
          {allStatuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-all ${filter === status ? 'bg-primary-500 text-white' : 'bg-surface-100 text-surface-600 dark:bg-surface-800 dark:text-surface-400'}`}
            >
              {statusConfig[status].label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-charcoal-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-50 dark:bg-surface-800/50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wider text-surface-500">
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Total</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Payment</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
              {filtered.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-surface-50 dark:hover:bg-surface-800/30">
                  <td className="px-5 py-3">
                    <span className="text-sm font-semibold text-surface-900 dark:text-white">#{order.order_number}</span>
                    <br />
                    <span className="text-xs text-surface-400">{order.items} items</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-sm text-surface-900 dark:text-white">{order.customer}</span>
                    <br />
                    <span className="text-xs text-surface-400">{order.phone}</span>
                  </td>
                  <td className="px-5 py-3 text-sm font-bold text-surface-900 dark:text-white">₹{order.total}</td>
                  <td className="px-5 py-3">
                    <div className="relative">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className={`appearance-none rounded-full px-3 py-1 pr-7 text-xs font-bold cursor-pointer ${statusConfig[order.status].color}`}
                      >
                        {allStatuses.map((s) => (
                          <option key={s} value={s}>{statusConfig[s].label}</option>
                        ))}
                      </select>
                      <ChevronDown size={10} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-medium text-surface-500 uppercase">{order.payment_method}</span>
                    <br />
                    <span className={`text-[10px] font-bold ${order.payment_status === 'completed' ? 'text-green-600' : order.payment_status === 'failed' ? 'text-red-500' : 'text-amber-500'}`}>
                      {order.payment_status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-surface-400">
                    {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => { setSelectedOrder(order); setShowModal(true); }}
                      className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-surface-100 hover:text-primary-600 dark:hover:bg-surface-700"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`Order #${selectedOrder?.order_number || ''}`} size="lg">
        {selectedOrder && (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                <p className="text-xs font-semibold uppercase text-surface-400 mb-1">Customer</p>
                <p className="text-sm font-medium text-surface-900 dark:text-white">{selectedOrder.customer}</p>
                <p className="text-xs text-surface-500">{selectedOrder.email}</p>
                <p className="text-xs text-surface-500">{selectedOrder.phone}</p>
              </div>
              <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                <p className="text-xs font-semibold uppercase text-surface-400 mb-1">Delivery Address</p>
                <p className="text-sm text-surface-600 dark:text-surface-400">{selectedOrder.address}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                <p className="text-xs font-semibold uppercase text-surface-400 mb-1">Order Total</p>
                <p className="text-lg font-bold text-surface-900 dark:text-white">₹{selectedOrder.total}</p>
              </div>
              <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                <p className="text-xs font-semibold uppercase text-surface-400 mb-1">Payment</p>
                <p className="text-sm font-medium text-surface-900 dark:text-white">{selectedOrder.payment_method.toUpperCase()}</p>
                <p className="text-xs text-surface-400">{selectedOrder.payment_status}</p>
              </div>
              <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                <p className="text-xs font-semibold uppercase text-surface-400 mb-1">Status</p>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${statusConfig[selectedOrder.status].color}`}>
                  {statusConfig[selectedOrder.status].label}
                </span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-surface-400 mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {allStatuses.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      updateOrderStatus(selectedOrder.id, s);
                      setSelectedOrder({ ...selectedOrder, status: s });
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedOrder.status === s
                        ? 'bg-primary-500 text-white ring-2 ring-primary-500/30'
                        : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-700 dark:text-surface-400'
                    }`}
                  >
                    {statusConfig[s].label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
