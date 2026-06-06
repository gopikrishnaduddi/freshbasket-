import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'FreshBasket terms and conditions for using our grocery delivery platform.',
};

export default function TermsPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'Terms & Conditions' }]} />
        <article className="prose prose-surface mt-8 dark:prose-invert max-w-none">
          <h1>Terms & Conditions</h1>
          <p className="text-surface-500">Last updated: January 1, 2025</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By using FreshBasket, you agree to these terms. If you do not agree, please do not use our services.</p>

          <h2>2. Account Registration</h2>
          <p>You must provide accurate information when creating an account. You are responsible for maintaining the confidentiality of your login credentials.</p>

          <h2>3. Orders & Pricing</h2>
          <p>All prices are in Indian Rupees (₹) and include applicable taxes. We reserve the right to modify prices at any time. Orders are confirmed via email.</p>

          <h2>4. Delivery</h2>
          <p>We aim to deliver within 30 minutes but delivery times may vary based on demand and location. Free delivery is available on orders above ₹499.</p>

          <h2>5. Payment</h2>
          <p>We currently support Cash on Delivery (COD). Online payment methods will be added in the future. All transactions are secure and encrypted.</p>

          <h2>6. Returns & Refunds</h2>
          <p>Items can be returned within 24 hours if damaged, expired, or incorrect. Refunds are processed to your FreshBasket wallet within 24 hours of return approval.</p>

          <h2>7. Cancellation</h2>
          <p>Orders can be cancelled before they are packed. Once packed, cancellation may not be possible. Refunds for cancelled orders are instant.</p>

          <h2>8. Limitation of Liability</h2>
          <p>FreshBasket is not liable for delays caused by circumstances beyond our control, including natural disasters, strikes, or technical failures.</p>

          <h2>9. Contact</h2>
          <p>For questions about these terms, contact <a href="mailto:legal@freshbasket.com">legal@freshbasket.com</a></p>
        </article>
      </div>
    </PageTransition>
  );
}
