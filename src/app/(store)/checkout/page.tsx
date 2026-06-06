'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { MapPin, Clock, CreditCard, CheckCircle, ArrowLeft, Truck, Banknote, Wallet } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import Link from 'next/link';
import toast from 'react-hot-toast';

const deliverySlots = [
  { id: '1', label: 'Today, 2-4 PM', time: '14:00-16:00' },
  { id: '2', label: 'Today, 4-6 PM', time: '16:00-18:00' },
  { id: '3', label: 'Today, 6-8 PM', time: '18:00-20:00' },
  { id: '4', label: 'Tomorrow, 9-11 AM', time: '09:00-11:00' },
  { id: '5', label: 'Tomorrow, 11-1 PM', time: '11:00-13:00' },
  { id: '6', label: 'Tomorrow, 2-4 PM', time: '14:00-16:00' },
];

const paymentMethods = [
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, description: 'Pay when your order arrives', available: true },
  { id: 'wallet', label: 'FreshBasket Wallet', icon: Wallet, description: 'Pay from wallet balance', available: false },
  { id: 'online', label: 'Online Payment', icon: CreditCard, description: 'UPI, Card, Net Banking', available: false, badge: 'Coming Soon' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart, getItemCount } = useCartStore();
  const [step, setStep] = useState(1);
  const [isPlacing, setIsPlacing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [address, setAddress] = useState({
    fullName: '', phone: '', addressLine1: '', addressLine2: '',
    city: '', state: '', pincode: '', landmark: '',
  });
  const [selectedSlot, setSelectedSlot] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [notes, setNotes] = useState('');

  const subtotal = getSubtotal();
  const deliveryCharge = subtotal >= 499 ? 0 : 29;
  const total = subtotal + deliveryCharge;

  const handlePlaceOrder = async () => {
    if (!address.fullName || !address.phone || !address.addressLine1 || !address.city || !address.pincode) {
      toast.error('Please fill in all required address fields');
      setStep(1);
      return;
    }
    if (!selectedSlot) {
      toast.error('Please select a delivery slot');
      setStep(2);
      return;
    }

    setIsPlacing(true);
    // Simulate order placement
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const ordNum = `FB${Date.now().toString().slice(-8)}`;
    setOrderNumber(ordNum);
    setOrderPlaced(true);
    clearCart();
    setIsPlacing(false);
    toast.success('Order placed successfully!');
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30"
        >
          <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h1 className="font-display text-3xl font-bold text-surface-900 dark:text-white">Order Placed! 🎉</h1>
          <p className="mt-3 text-surface-500 dark:text-surface-400">
            Your order <span className="font-bold text-primary-600 dark:text-primary-400">#{orderNumber}</span> has been placed successfully.
          </p>
          <p className="mt-1 text-sm text-surface-400">You&apos;ll receive an email confirmation shortly.</p>

          <div className="mt-8 rounded-2xl border border-surface-200 bg-white p-6 text-left dark:border-surface-700 dark:bg-charcoal-800">
            <h3 className="font-semibold text-surface-900 dark:text-white">Order Details</h3>
            <div className="mt-3 space-y-2 text-sm text-surface-500 dark:text-surface-400">
              <div className="flex justify-between"><span>Order Number</span><span className="font-medium text-surface-900 dark:text-white">#{orderNumber}</span></div>
              <div className="flex justify-between"><span>Items</span><span>{getItemCount()}</span></div>
              <div className="flex justify-between"><span>Payment</span><span>Cash on Delivery</span></div>
              <div className="flex justify-between"><span>Delivery</span><span>{deliverySlots.find(s => s.id === selectedSlot)?.label || 'Standard'}</span></div>
              <div className="flex justify-between border-t border-surface-100 pt-2 text-base font-bold text-surface-900 dark:border-surface-700 dark:text-white">
                <span>Total</span><span>₹{total.toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/orders">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                <Truck size={18} /> Track Order
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Redirect to cart if empty — must be in useEffect to avoid SSR location error
  useEffect(() => {
    if (items.length === 0 && !orderPlaced) {
      router.push('/cart');
    }
  }, [items.length, orderPlaced, router]);

  if (items.length === 0 && !orderPlaced) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />

      {/* Progress Steps */}
      <div className="mt-6 flex items-center justify-center gap-0">
        {['Address', 'Delivery', 'Payment', 'Review'].map((label, i) => {
          const stepNum = i + 1;
          const isActive = step === stepNum;
          const isCompleted = step > stepNum;
          return (
            <div key={label} className="flex items-center">
              <button
                onClick={() => step > stepNum && setStep(stepNum)}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all ${
                  isCompleted ? 'bg-primary-500 text-white' :
                  isActive ? 'bg-primary-500 text-white ring-4 ring-primary-500/20' :
                  'bg-surface-200 text-surface-500 dark:bg-surface-700 dark:text-surface-400'
                }`}
              >
                {isCompleted ? '✓' : stepNum}
              </button>
              <span className={`ml-2 hidden text-sm font-medium sm:inline ${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-surface-400'}`}>
                {label}
              </span>
              {i < 3 && <div className={`mx-3 h-0.5 w-8 sm:w-12 ${step > stepNum ? 'bg-primary-500' : 'bg-surface-200 dark:bg-surface-700'}`} />}
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Step Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Address */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-surface-900 dark:text-white">
                <MapPin size={22} className="text-primary-500" /> Delivery Address
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Input label="Full Name *" placeholder="John Doe" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} required id="checkout-name" />
                <Input label="Phone Number *" placeholder="+91 98765 43210" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} required id="checkout-phone" />
                <div className="sm:col-span-2"><Input label="Address Line 1 *" placeholder="House/Flat No., Building Name" value={address.addressLine1} onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })} required id="checkout-addr1" /></div>
                <div className="sm:col-span-2"><Input label="Address Line 2" placeholder="Street, Area" value={address.addressLine2} onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })} id="checkout-addr2" /></div>
                <Input label="City *" placeholder="Hyderabad" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required id="checkout-city" />
                <Input label="State *" placeholder="Telangana" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} required id="checkout-state" />
                <Input label="Pincode *" placeholder="500081" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} required id="checkout-pincode" />
                <Input label="Landmark" placeholder="Near..." value={address.landmark} onChange={(e) => setAddress({ ...address, landmark: e.target.value })} id="checkout-landmark" />
              </div>
              <div className="mt-6 flex justify-end">
                <Button onClick={() => setStep(2)} size="lg" className="gap-2" id="checkout-next-1">Continue <ArrowLeft size={16} className="rotate-180" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Delivery Slot */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-surface-900 dark:text-white">
                <Clock size={22} className="text-primary-500" /> Choose Delivery Slot
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {deliverySlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot.id)}
                    className={`rounded-xl border-2 p-4 text-left transition-all ${
                      selectedSlot === slot.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-surface-200 hover:border-surface-300 dark:border-surface-700 dark:hover:border-surface-600'
                    }`}
                  >
                    <p className="font-semibold text-surface-900 dark:text-white text-sm">{slot.label}</p>
                    <p className="text-xs text-surface-400 mt-0.5">{slot.time}</p>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                <Button onClick={() => setStep(3)} size="lg" className="gap-2" id="checkout-next-2">Continue <ArrowLeft size={16} className="rotate-180" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-surface-900 dark:text-white">
                <CreditCard size={22} className="text-primary-500" /> Payment Method
              </h2>
              <div className="mt-6 space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => method.available && setPaymentMethod(method.id)}
                    disabled={!method.available}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
                      paymentMethod === method.id
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : method.available
                        ? 'border-surface-200 hover:border-surface-300 dark:border-surface-700'
                        : 'border-surface-100 opacity-50 cursor-not-allowed dark:border-surface-800'
                    }`}
                  >
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${paymentMethod === method.id ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-surface-100 text-surface-500 dark:bg-surface-800'}`}>
                      <method.icon size={20} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-surface-900 dark:text-white text-sm">{method.label}</p>
                      <p className="text-xs text-surface-400">{method.description}</p>
                    </div>
                    {method.badge && (
                      <span className="rounded-full bg-accent-100 px-2.5 py-1 text-[10px] font-bold text-accent-700 dark:bg-accent-900/30 dark:text-accent-400">{method.badge}</span>
                    )}
                    {paymentMethod === method.id && (
                      <CheckCircle size={20} className="text-primary-500" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                <Button onClick={() => setStep(4)} size="lg" className="gap-2" id="checkout-next-3">Review Order <ArrowLeft size={16} className="rotate-180" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-surface-900 dark:text-white">
                <CheckCircle size={22} className="text-primary-500" /> Review Order
              </h2>

              <div className="mt-6 space-y-4">
                {/* Address */}
                <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase text-surface-400">Delivery Address</p>
                    <button onClick={() => setStep(1)} className="text-xs text-primary-600 dark:text-primary-400">Edit</button>
                  </div>
                  <p className="mt-1 text-sm text-surface-900 dark:text-white font-medium">{address.fullName}</p>
                  <p className="text-sm text-surface-500">{address.addressLine1}, {address.city} - {address.pincode}</p>
                  <p className="text-sm text-surface-500">{address.phone}</p>
                </div>

                {/* Slot */}
                <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase text-surface-400">Delivery Slot</p>
                    <button onClick={() => setStep(2)} className="text-xs text-primary-600 dark:text-primary-400">Edit</button>
                  </div>
                  <p className="mt-1 text-sm font-medium text-surface-900 dark:text-white">
                    {deliverySlots.find(s => s.id === selectedSlot)?.label || 'Not selected'}
                  </p>
                </div>

                {/* Payment */}
                <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase text-surface-400">Payment Method</p>
                    <button onClick={() => setStep(3)} className="text-xs text-primary-600 dark:text-primary-400">Edit</button>
                  </div>
                  <p className="mt-1 text-sm font-medium text-surface-900 dark:text-white">Cash on Delivery</p>
                </div>

                {/* Items */}
                <div className="rounded-xl bg-surface-50 p-4 dark:bg-surface-800/50">
                  <p className="text-xs font-semibold uppercase text-surface-400 mb-3">Items ({getItemCount()})</p>
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between py-2 border-b border-surface-200 last:border-0 dark:border-surface-700">
                      <div>
                        <p className="text-sm font-medium text-surface-900 dark:text-white">{item.product.name}</p>
                        <p className="text-xs text-surface-400">Qty: {item.quantity} × ₹{(item.product.sale_price || item.product.price).toFixed(0)}</p>
                      </div>
                      <p className="text-sm font-bold text-surface-900 dark:text-white">₹{((item.product.sale_price || item.product.price) * item.quantity).toFixed(0)}</p>
                    </div>
                  ))}
                </div>

                {/* Notes */}
                <div>
                  <label htmlFor="order-notes" className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">Order Notes (Optional)</label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    placeholder="Any special instructions..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm focus:border-primary-500 focus:outline-none dark:border-surface-700 dark:bg-surface-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(3)}>← Back</Button>
                <Button onClick={handlePlaceOrder} isLoading={isPlacing} size="lg" className="gap-2" id="place-order">
                  Place Order — ₹{total.toFixed(0)}
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Sticky Summary */}
        <div className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800">
            <h3 className="font-display text-lg font-bold text-surface-900 dark:text-white">Summary</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-surface-600 dark:text-surface-400"><span>Subtotal ({getItemCount()} items)</span><span>₹{subtotal.toFixed(0)}</span></div>
              <div className="flex justify-between text-surface-600 dark:text-surface-400"><span>Delivery</span><span>{deliveryCharge === 0 ? <span className="text-green-600">FREE</span> : `₹${deliveryCharge}`}</span></div>
              <div className="flex justify-between border-t border-surface-100 pt-2 text-base font-bold text-surface-900 dark:border-surface-700 dark:text-white"><span>Total</span><span>₹{total.toFixed(0)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
