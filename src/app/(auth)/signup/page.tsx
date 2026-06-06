'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, User } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function SignupPage() {
  const { signUp, isLoading } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showVerification, setShowVerification] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = 'Enter a valid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const result = await signUp(email, password, fullName);
    if (result?.needsVerification) {
      setShowVerification(true);
    }
  };

  if (showVerification) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
          <Mail className="h-10 w-10 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white">
          Check your email
        </h2>
        <p className="mt-3 text-surface-500 dark:text-surface-400">
          We&apos;ve sent a verification link to{' '}
          <span className="font-semibold text-surface-700 dark:text-surface-200">
            {email}
          </span>
          . Click the link to verify your account.
        </p>
        <div className="mt-8 space-y-3">
          <Link href="/login">
            <Button className="w-full" size="lg">
              Go to Login
            </Button>
          </Link>
          <p className="text-sm text-surface-400 dark:text-surface-500">
            Didn&apos;t receive the email? Check your spam folder.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="font-display text-3xl font-bold text-surface-900 dark:text-white">
          Create an account
        </h2>
        <p className="mt-2 text-surface-500 dark:text-surface-400">
          Join FreshBasket for fresh groceries delivered fast
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            icon={<User size={18} />}
            autoComplete="name"
            id="signup-name"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            icon={<Mail size={18} />}
            autoComplete="email"
            id="signup-email"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Input
            label="Password"
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            icon={<Lock size={18} />}
            autoComplete="new-password"
            id="signup-password"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            icon={<Lock size={18} />}
            autoComplete="new-password"
            id="signup-confirm-password"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-2"
        >
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-surface-300 text-primary-500 focus:ring-primary-500"
            required
            id="signup-terms"
          />
          <label
            htmlFor="signup-terms"
            className="text-sm text-surface-500 dark:text-surface-400"
          >
            I agree to the{' '}
            <Link
              href="/terms"
              className="text-primary-600 hover:underline dark:text-primary-400"
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              href="/privacy"
              className="text-primary-600 hover:underline dark:text-primary-400"
            >
              Privacy Policy
            </Link>
          </label>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
            size="lg"
            id="signup-submit"
          >
            Create Account
          </Button>
        </motion.div>
      </form>

      <p className="mt-8 text-center text-sm text-surface-500 dark:text-surface-400">
        Already have an account?{' '}
        <Link
          href="/login"
          className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
