import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'FreshBasket privacy policy — how we collect, use, and protect your data.',
};

export default function PrivacyPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
        <article className="prose prose-surface mt-8 dark:prose-invert max-w-none">
          <h1>Privacy Policy</h1>
          <p className="text-surface-500">Last updated: January 1, 2025</p>

          <h2>1. Information We Collect</h2>
          <p>We collect information you provide when creating an account, placing orders, or contacting us. This includes your name, email, phone number, delivery addresses, and order history.</p>

          <h2>2. How We Use Your Information</h2>
          <p>Your information is used to process orders, provide delivery services, send order updates, improve our platform, and provide customer support. We never sell your personal data to third parties.</p>

          <h2>3. Data Security</h2>
          <p>We use industry-standard encryption and security practices to protect your data. All sensitive information is transmitted over HTTPS and stored with proper encryption.</p>

          <h2>4. Cookies</h2>
          <p>We use essential cookies for authentication and session management. Analytics cookies help us understand how you use our platform to improve your experience.</p>

          <h2>5. Third-Party Services</h2>
          <p>We use Supabase for authentication and data storage. Payment processing is handled securely through our payment partners. These services have their own privacy policies.</p>

          <h2>6. Your Rights</h2>
          <p>You can access, update, or delete your personal information at any time through your dashboard settings. You can also contact us to request a complete data export or deletion.</p>

          <h2>7. Contact</h2>
          <p>For privacy concerns, contact us at <a href="mailto:privacy@freshbasket.com">privacy@freshbasket.com</a></p>
        </article>
      </div>
    </PageTransition>
  );
}
