import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Heart, Users, Truck, Leaf, Award, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about FreshBasket — our mission to deliver the freshest groceries to your doorstep in minutes.',
};

const values = [
  { icon: Leaf, title: 'Freshness First', description: 'We source directly from farms and mandis every single day to ensure peak freshness.' },
  { icon: Truck, title: 'Lightning Delivery', description: 'Get your groceries delivered within 30 minutes. Because fresh shouldn\'t wait.' },
  { icon: ShieldCheck, title: 'Quality Assured', description: 'Every item passes our rigorous 3-step quality check before reaching your doorstep.' },
  { icon: Heart, title: 'Customer Love', description: 'Over 50,000 happy customers trust us for their daily grocery needs.' },
  { icon: Award, title: 'Best Prices', description: 'We negotiate directly with suppliers to bring you the most competitive prices.' },
  { icon: Users, title: 'Community Driven', description: 'Supporting local farmers and building sustainable supply chains.' },
];

const stats = [
  { value: '50K+', label: 'Happy Customers' },
  { value: '10K+', label: 'Products' },
  { value: '500+', label: 'Deliveries Daily' },
  { value: '30 min', label: 'Avg Delivery' },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'About Us' }]} />

        {/* Hero */}
        <div className="mt-8 text-center">
          <span className="text-5xl">🌿</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-surface-900 dark:text-white sm:text-5xl">
            About <span className="gradient-text">FreshBasket</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-surface-500 dark:text-surface-400">
            We started with a simple mission: make fresh, quality groceries accessible to every household. 
            From farm to your table in minutes — that&apos;s the FreshBasket promise.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-surface-200 bg-white p-6 text-center dark:border-surface-700 dark:bg-charcoal-800">
              <p className="font-display text-3xl font-bold text-primary-600 dark:text-primary-400">{stat.value}</p>
              <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-primary-50 to-accent-50 p-8 dark:from-charcoal-800 dark:to-charcoal-800 sm:p-12">
          <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">Our Story</h2>
          <div className="mt-4 space-y-4 text-surface-600 dark:text-surface-400 leading-relaxed">
            <p>Founded in 2024, FreshBasket was born from a simple frustration: why does buying fresh groceries have to be so time-consuming? Our founders, avid home cooks themselves, realized that the journey from farm to table could be dramatically shortened with technology.</p>
            <p>Today, we work directly with over 200 local farmers and suppliers across India to bring you the freshest produce, dairy, and essentials. Our cold-chain logistics ensure that every item reaches your door in peak condition.</p>
            <p>We&apos;re not just a grocery delivery app — we&apos;re building a community that values freshness, quality, and convenience. Every order you place helps support local farmers and sustainable agriculture.</p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h2 className="text-center font-display text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">What We Stand For</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="group rounded-2xl border border-surface-200 bg-white p-6 transition-all hover:shadow-card-hover dark:border-surface-700 dark:bg-charcoal-800">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-transform group-hover:scale-110 dark:bg-primary-900/30 dark:text-primary-400">
                  <value.icon size={24} />
                </div>
                <h3 className="font-display text-lg font-bold text-surface-900 dark:text-white">{value.title}</h3>
                <p className="mt-2 text-sm text-surface-500 dark:text-surface-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 mb-8 text-center">
          <p className="text-lg text-surface-500 dark:text-surface-400">Ready to experience the freshest groceries?</p>
          <a href="/shop" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-3 font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-600">
            Start Shopping →
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
