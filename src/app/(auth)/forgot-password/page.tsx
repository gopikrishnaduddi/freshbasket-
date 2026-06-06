'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email');
      return;
    }

    setIsLoading(true);
    setError('');
    const result = await resetPassword(email);
    setIsLoading(false);
    if (result.success) {
      setIsSent(true);
    }
  };

  if (isSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
          <CheckCircle className="h-10 w-10 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white">
          Reset link sent
        </h2>
        <p className="mt-3 text-surface-500 dark:text-surface-400">
          We&apos;ve sent a password reset link to{' '}
          <span className="font-semibold text-surface-700 dark:text-surface-200">
            {email}
          </span>
        </p>
        <div className="mt-8 space-y-3">
          <Link href="/login">
            <Button className="w-full" size="lg">
              Back to Login
            </Button>
          </Link>
          <button
            onClick={() => setIsSent(false)}
            className="text-sm text-primary-600 hover:underline dark:text-primary-400"
          >
            Try a different email
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <Link
        href="/login"
        className="mb-8 inline-flex items-center gap-2 text-sm text-surface-500 transition-colors hover:text-surface-700 dark:text-surface-400 dark:hover:text-surface-200"
      >
        <ArrowLeft size={16} />
        Back to login
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="font-display text-3xl font-bold text-surface-900 dark:text-white">
          Forgot password?
        </h2>
        <p className="mt-2 text-surface-500 dark:text-surface-400">
          No worries, we&apos;ll send you reset instructions.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            error={error}
            icon={<Mail size={18} />}
            autoComplete="email"
            id="forgot-email"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
            size="lg"
            id="forgot-submit"
          >
            Send Reset Link
          </Button>
        </motion.div>
      </form>
    </div>
  );
}
