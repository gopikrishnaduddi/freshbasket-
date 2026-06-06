import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { OffersContent } from './offers-content';

export const metadata: Metadata = {
  title: 'Offers & Deals',
  description: 'Grab the best deals on fresh groceries. Use coupon codes for extra savings at FreshBasket.',
};

export default function OffersPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'Offers' }]} />
        <div className="mt-6">
          <h1 className="font-display text-3xl font-bold text-surface-900 dark:text-white">
            🔥 Offers & Deals
          </h1>
          <p className="mt-1 text-surface-500 dark:text-surface-400">
            Grab the best deals before they expire!
          </p>
        </div>
        <OffersContent />
      </div>
    </PageTransition>
  );
}
