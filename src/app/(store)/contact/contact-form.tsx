'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { User, Mail, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    toast.success('Message sent! We\'ll get back to you soon.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Full Name" placeholder="John Doe" icon={<User size={16} />} required id="contact-name" />
        <Input label="Email" type="email" placeholder="you@example.com" icon={<Mail size={16} />} required id="contact-email" />
      </div>
      <Input label="Subject" placeholder="What is this about?" required id="contact-subject" />
      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-surface-700 dark:text-surface-300">Message</label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us how we can help..."
          required
          className="flex w-full rounded-xl border border-surface-200 bg-white px-4 py-3 text-sm text-surface-900 shadow-sm placeholder:text-surface-400 hover:border-surface-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none dark:border-surface-700 dark:bg-surface-800/50 dark:text-surface-100 dark:hover:border-surface-600 dark:focus:border-primary-400"
        />
      </div>
      <Button type="submit" isLoading={isLoading} size="lg" className="w-full sm:w-auto" id="contact-submit">
        <MessageSquare size={16} />
        Send Message
      </Button>
    </form>
  );
}
