import { Metadata } from 'next';
import { PageTransition } from '@/components/ui/page-transition';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { ContactForm } from './contact-form';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with FreshBasket. We\'re here to help with orders, feedback, and inquiries.',
};

const contactInfo = [
  { icon: MapPin, title: 'Address', info: 'Hyderabad, Telangana, India - 500081' },
  { icon: Phone, title: 'Phone', info: '+91 98765 43210' },
  { icon: Mail, title: 'Email', info: 'support@freshbasket.com' },
  { icon: Clock, title: 'Hours', info: 'Mon-Sun: 7:00 AM - 10:00 PM' },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Breadcrumb items={[{ label: 'Contact Us' }]} />

        <div className="mt-8 text-center">
          <span className="text-5xl">💬</span>
          <h1 className="mt-4 font-display text-4xl font-bold text-surface-900 dark:text-white">
            Get in Touch
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-surface-500 dark:text-surface-400">
            Have a question, feedback, or issue with your order? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="space-y-4 lg:col-span-2">
            {contactInfo.map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-xl border border-surface-200 bg-white p-5 dark:border-surface-700 dark:bg-charcoal-800">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white">{item.title}</p>
                  <p className="mt-0.5 text-sm text-surface-500 dark:text-surface-400">{item.info}</p>
                </div>
              </div>
            ))}

            <div className="rounded-xl gradient-hero p-6 text-white">
              <MessageSquare size={28} className="mb-3" />
              <h3 className="font-display text-lg font-bold">Need urgent help?</h3>
              <p className="mt-1 text-sm text-white/70">Call us directly for order-related issues. We typically respond within 2 minutes.</p>
              <a href="tel:+919876543210" className="mt-4 inline-block rounded-lg bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm hover:bg-white/30">
                Call Now →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-charcoal-800 lg:col-span-3 sm:p-8">
            <h2 className="font-display text-xl font-bold text-surface-900 dark:text-white">Send us a message</h2>
            <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">We&apos;ll get back to you within 24 hours.</p>
            <ContactForm />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
