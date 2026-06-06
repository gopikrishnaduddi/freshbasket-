'use client';

import { useCallback } from 'react';
import { useAuthStore } from '@/stores/auth-store';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

/**
 * Mock auth hook — no Supabase dependency.
 * Simulates auth actions with toast feedback for UI testing.
 * Replace with real Supabase auth when connecting backend.
 */
export function useAuth() {
  const { user, isLoading, isAuthenticated, setUser, setLoading, logout: clearAuth } = useAuthStore();
  const router = useRouter();

  const signUp = useCallback(
    async (email: string, _password: string, fullName: string) => {
      setLoading(true);
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      setLoading(false);
      toast.success('Account created! (Demo mode — no email verification needed)');
      // Auto-login in demo mode
      setUser({
        id: 'demo-user-001',
        email,
        full_name: fullName,
        phone: null,
        avatar_url: null,
        role: 'customer',
        loyalty_points: 100,
        wallet_balance: 250,
        referral_code: 'FRESH100',
        referred_by: null,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      router.push('/');
      return { success: true, needsVerification: false };
    },
    [setLoading, setUser, router]
  );

  const signIn = useCallback(
    async (email: string, _password: string) => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setUser({
        id: 'demo-user-001',
        email,
        full_name: 'Demo User',
        phone: '+91 98765 43210',
        avatar_url: null,
        role: 'customer',
        loyalty_points: 250,
        wallet_balance: 500,
        referral_code: 'FRESH100',
        referred_by: null,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      setLoading(false);
      toast.success('Welcome back! (Demo mode)');
      router.push('/');
      return { success: true };
    },
    [setLoading, setUser, router]
  );

  const signOut = useCallback(async () => {
    clearAuth();
    router.push('/');
    toast.success('Signed out successfully');
  }, [router, clearAuth]);

  const resetPassword = useCallback(async (_email: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success('Password reset email sent! (Demo mode)');
    return { success: true };
  }, []);

  const updatePassword = useCallback(async (_newPassword: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success('Password updated! (Demo mode)');
    return { success: true };
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
  };
}
