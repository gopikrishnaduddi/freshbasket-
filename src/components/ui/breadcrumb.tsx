import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('flex items-center text-sm', className)}
    >
      <ol className="flex items-center gap-1">
        <li>
          <Link
            href="/"
            className="flex items-center text-surface-400 transition-colors hover:text-primary-500 dark:text-surface-500 dark:hover:text-primary-400"
          >
            <Home size={14} />
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <ChevronRight
              size={14}
              className="text-surface-300 dark:text-surface-600"
            />
            {item.href && index < items.length - 1 ? (
              <Link
                href={item.href}
                className="text-surface-500 transition-colors hover:text-primary-500 dark:text-surface-400 dark:hover:text-primary-400"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-surface-900 dark:text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
