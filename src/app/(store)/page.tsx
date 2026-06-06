import { Metadata } from 'next';
import { HeroBanner, FeaturesStrip } from '@/components/home/hero-banner';
import { CategoryGrid } from '@/components/home/category-grid';
import { BestsellersSection } from '@/components/home/bestsellers-section';
import { DealsSection } from '@/components/home/deals-section';
import { NewsletterSection } from '@/components/home/newsletter-section';

export const metadata: Metadata = {
  title: 'FreshBasket — Fresh Groceries Delivered in Minutes',
  description:
    'Order fresh vegetables, fruits, groceries, dairy products, and more from FreshBasket. Get fast delivery right to your doorstep with the best prices.',
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesStrip />
      <CategoryGrid />
      <BestsellersSection />
      <DealsSection />
      <NewsletterSection />
    </>
  );
}
