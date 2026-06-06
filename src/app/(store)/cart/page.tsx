'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Trash2, ArrowRight, Tag, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { Button } from '@/components/ui/button';
import { QuantitySelector } from '@/components/ui/quantity-selector';
import { PriceTag } from '@/components/ui/price-tag';
import { EmptyState } from '@/components/ui/empty-state';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart, getItemCount } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

  const subtotal = getSubtotal();
  const deliveryCharge = subtotal >= 499 ? 0 : 29;
  const discount = appliedCoupon?.discount || 0;
  const total = subtotal - discount + deliveryCharge;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FRESH50' && subtotal >= 299) {
      setAppliedCoupon({ code: 'FRESH50', discount: 50 });
      toast.success('Coupon applied! ₹50 off');
    } else if (couponCode.toUpperCase() === 'SAVE20' && subtotal >= 500) {
      const disc = Math.min(subtotal * 0.2, 200);
      setAppliedCoupon({ code: 'SAVE20', discount: disc });
      toast.success(`Coupon applied! ₹${disc.toFixed(0)} off`);
    } else {
      toast.error('Invalid or inapplicable coupon');
    }
    setCouponCode('');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'Cart' }]} />
        <EmptyState
          icon={<ShoppingCart size={64} />}
          title="Your cart is empty"
          description="Looks like you haven't added any items yet. Start shopping to fill your basket!"
          action={
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                <ShoppingBag size={18} />
                Start Shopping
              </Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'Cart' }]} />

      <div className="mt-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
          Shopping Cart
          <span className="ml-2 text-lg text-surface-400">({getItemCount()} items)</span>
        </h1>
        <button
          onClick={() => { clearCart(); toast.success('Cart cleared'); }}
          className="text-sm font-medium text-red-500 hover:text-red-600"
        >
          Clear All
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                className="flex items-center gap-4 rounded-2xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-charcoal-800"
              >
                {/* Image */}
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-50 dark:bg-surface-800">
                  {item.product.images?.find((img) => img.is_primary)?.image_url ? (
                    <Image
                      src={item.product.images.find((img) => img.is_primary)!.image_url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <ShoppingBag size={24} className="text-surface-300" />
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.slug}`} className="text-sm font-semibold text-surface-900 hover:text-primary-600 dark:text-white line-clamp-1">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-surface-400 mt-0.5">{item.product.weight || item.product.unit}</p>
                  <div className="mt-2">
                    <PriceTag price={item.product.price} salePrice={item.product.sale_price} size="sm" />
                  </div>
                </div>

                {/* Quantity + Remove */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="rounded-lg p-1.5 text-surface-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                  >
                    <Trash2 size={16} />
                  </button>
                  <QuantitySelector
                    quantity={item.quantity}
                    onIncrease={() => updateQuantity(item.product.id, item.quantity + 1)}
                    onDecrease={() =>
                      item.quantity <= 1
                        ? removeItem(item.product.id)
                        : updateQuantity(item.product.id, item.quantity - 1)
                    }
                    size="sm"
                  />
                  <p className="text-sm font-bold text-surface-900 dark:text-white">
                    ₹{((item.product.sale_price || item.product.price) * item.quantity).toFixed(0)}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white">
              Order Summary
            </h2>

            {/* Coupon */}
            <div className="mt-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full rounded-xl border border-surface-200 bg-surface-50 py-2.5 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none dark:border-surface-700 dark:bg-surface-800 dark:text-white"
                    id="cart-coupon"
                  />
                </div>
                <Button variant="outline" size="sm" onClick={handleApplyCoupon} id="apply-coupon">
                  Apply
                </Button>
              </div>
              {appliedCoupon && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-xs dark:bg-green-900/20"
                >
                  <span className="font-medium text-green-700 dark:text-green-400">
                    🎉 {appliedCoupon.code} applied — ₹{appliedCoupon.discount.toFixed(0)} off
                  </span>
                  <button onClick={() => setAppliedCoupon(null)} className="text-green-600 hover:text-green-700">
                    Remove
                  </button>
                </motion.div>
              )}
            </div>

            {/* Breakdown */}
            <div className="mt-6 space-y-3 border-t border-surface-100 pt-4 dark:border-surface-700">
              <div className="flex justify-between text-sm text-surface-600 dark:text-surface-400">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                  <span>Coupon Discount</span>
                  <span>-₹{discount.toFixed(0)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-surface-600 dark:text-surface-400">
                <span>Delivery</span>
                <span>{deliveryCharge === 0 ? <span className="text-green-600 dark:text-green-400">FREE</span> : `₹${deliveryCharge}`}</span>
              </div>
              {deliveryCharge > 0 && (
                <p className="text-xs text-surface-400">Add ₹{(499 - subtotal).toFixed(0)} more for free delivery</p>
              )}
              <div className="flex justify-between border-t border-surface-100 pt-3 text-lg font-bold text-surface-900 dark:border-surface-700 dark:text-white">
                <span>Total</span>
                <span>₹{total.toFixed(0)}</span>
              </div>
            </div>

            {/* Checkout */}
            <Link href="/checkout" className="mt-6 block">
              <Button className="w-full gap-2" size="xl" id="proceed-checkout">
                Proceed to Checkout
                <ArrowRight size={18} />
              </Button>
            </Link>

            <Link href="/shop" className="mt-3 block text-center text-sm text-primary-600 hover:underline dark:text-primary-400">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
