'use client';

import { Accordion } from '@/components/ui/accordion';

const faqItems = [
  { id: '1', title: 'How does FreshBasket delivery work?', content: 'Once you place an order, our delivery partners pick your items from the nearest dark store and deliver them to your doorstep within 30 minutes. You can track your order in real-time through the app.' },
  { id: '2', title: 'What are the delivery charges?', content: 'Delivery is FREE on all orders above ₹499. For orders below ₹499, a nominal delivery charge of ₹29 is applied. We also offer monthly subscription plans for unlimited free deliveries.' },
  { id: '3', title: 'What payment methods do you accept?', content: 'Currently, we accept Cash on Delivery (COD). Online payment options including UPI, Credit/Debit cards, and Net Banking will be available soon.' },
  { id: '4', title: 'Can I return or exchange items?', content: 'Yes! If you receive a damaged, expired, or wrong item, you can request a return within 24 hours of delivery. We\'ll arrange a free pickup or instant refund to your wallet.' },
  { id: '5', title: 'How do I track my order?', content: 'Go to "My Orders" in your dashboard. You can see real-time status updates: Pending → Confirmed → Packed → Shipped → Out for Delivery → Delivered.' },
  { id: '6', title: 'What are your delivery hours?', content: 'We deliver from 7:00 AM to 10:00 PM, 7 days a week. You can choose a preferred delivery slot while placing your order.' },
  { id: '7', title: 'How do I apply a coupon code?', content: 'On the cart page, enter your coupon code in the "Apply Coupon" field and click Apply. The discount will be automatically reflected in your order total.' },
  { id: '8', title: 'Do you deliver to my area?', content: 'We currently deliver across Hyderabad. Enter your pincode during checkout to check if delivery is available in your area. We\'re expanding to more cities soon!' },
  { id: '9', title: 'How fresh are your products?', content: 'We source directly from farms and mandis daily. All produce goes through a 3-step quality check. Our cold-chain logistics ensure items stay fresh during transit.' },
  { id: '10', title: 'How do I contact customer support?', content: 'You can reach us via: Phone: +91 98765 43210 (7AM-10PM), Email: support@freshbasket.com, or through the Contact page on our website. We typically respond within 2 minutes for calls.' },
];

export function FaqContent() {
  return <Accordion items={faqItems} />;
}
