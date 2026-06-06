import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { FaqContent } from './faq-content';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about FreshBasket — delivery, payments, returns, and more.',
};

export default function FaqPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'FAQ' }]} />
        <div className="mt-8 text-center">
          <span className="text-5xl">❓</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-surface-900 dark:text-white">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-surface-500 dark:text-surface-400">
            Find answers to common questions about ordering, delivery, and more.
          </p>
        </div>
        <div className="mt-10">
          <FaqContent />
        </div>
      </div>
    </PageTransition>
  );
}
