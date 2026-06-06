import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'Vegetables', href: '/category/vegetables' },
    { label: 'Fruits', href: '/category/fruits' },
    { label: 'Groceries', href: '/category/groceries' },
    { label: 'Dairy & Eggs', href: '/category/dairy-eggs' },
    { label: 'Beverages', href: '/category/beverages' },
    { label: 'All Categories', href: '/shop' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Delivery Info', href: '/faq' },
    { label: 'Return Policy', href: '/terms' },
    { label: 'Track Order', href: '/orders' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Cookie Policy', href: '/privacy' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-surface-50 dark:border-surface-800 dark:bg-charcoal-900">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
                <span className="text-xl">🥬</span>
              </div>
              <span className="font-display text-xl font-bold text-surface-900 dark:text-white">
                Fresh<span className="text-primary-500">Basket</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-surface-500 dark:text-surface-400">
              Fresh groceries delivered to your doorstep in minutes. Quality
              guaranteed, always.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-surface-500 dark:text-surface-400">
                <MapPin size={14} className="shrink-0 text-primary-500" />
                <span>Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-surface-500 dark:text-surface-400">
                <Phone size={14} className="shrink-0 text-primary-500" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-surface-500 dark:text-surface-400">
                <Mail size={14} className="shrink-0 text-primary-500" />
                <span>support@freshbasket.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-surface-500 dark:text-surface-400">
                <Clock size={14} className="shrink-0 text-primary-500" />
                <span>7:00 AM - 10:00 PM</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white">
              Support
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-900 dark:text-white">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-surface-500 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-primary-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-surface-200 dark:border-surface-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-surface-400 dark:text-surface-500 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} FreshBasket. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-primary-500 animate-pulse-soft" />
              Delivering fresh since 2024
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
