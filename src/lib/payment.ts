// ===========================================
// Modular Payment Service
// ===========================================
// Currently implements COD. Architecture supports adding
// online payment gateways (Razorpay, Stripe, etc.) later.

import type { PaymentMethod, PaymentStatus } from '@/types/database';

export interface PaymentRequest {
  orderId: string;
  amount: number;
  method: PaymentMethod;
  metadata?: Record<string, unknown>;
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  status: PaymentStatus;
  method: PaymentMethod;
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  error?: string;
}

// Payment processor interface — implement this for each gateway
export interface PaymentProcessor {
  name: string;
  processPayment(request: PaymentRequest): Promise<PaymentResult>;
  verifyPayment?(paymentId: string): Promise<PaymentResult>;
  refundPayment?(paymentId: string, amount: number): Promise<PaymentResult>;
}

// ===========================================
// Cash On Delivery Processor
// ===========================================
class CODProcessor implements PaymentProcessor {
  name = 'cod';

  async processPayment(request: PaymentRequest): Promise<PaymentResult> {
    // COD payments are always pending until delivery
    return {
      success: true,
      status: 'pending',
      method: 'cod',
      paymentId: `cod_${request.orderId}_${Date.now()}`,
    };
  }

  async verifyPayment(): Promise<PaymentResult> {
    return {
      success: true,
      status: 'pending',
      method: 'cod',
    };
  }
}

// ===========================================
// Wallet Processor
// ===========================================
class WalletProcessor implements PaymentProcessor {
  name = 'wallet';

  async processPayment(request: PaymentRequest): Promise<PaymentResult> {
    // Wallet payment would deduct from user's wallet balance
    // This is handled at the database level
    return {
      success: true,
      status: 'completed',
      method: 'wallet',
      paymentId: `wallet_${request.orderId}_${Date.now()}`,
    };
  }
}

// ===========================================
// Payment Gateway Factory
// ===========================================
// Add new payment processors here when integrating online payments

const processors: Record<string, PaymentProcessor> = {
  cod: new CODProcessor(),
  wallet: new WalletProcessor(),
  // Future: razorpay: new RazorpayProcessor(),
  // Future: stripe: new StripeProcessor(),
};

export function getPaymentProcessor(method: PaymentMethod): PaymentProcessor {
  const processor = processors[method];
  if (!processor) {
    throw new Error(`Payment processor not found for method: ${method}`);
  }
  return processor;
}

export async function processPayment(
  request: PaymentRequest
): Promise<PaymentResult> {
  const processor = getPaymentProcessor(request.method);
  return processor.processPayment(request);
}

// Supported payment methods
export const PAYMENT_METHODS: {
  id: PaymentMethod;
  name: string;
  description: string;
  icon: string;
  enabled: boolean;
}[] = [
  {
    id: 'cod',
    name: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: 'Banknote',
    enabled: true,
  },
  {
    id: 'wallet',
    name: 'FreshBasket Wallet',
    description: 'Pay using your wallet balance',
    icon: 'Wallet',
    enabled: true,
  },
  {
    id: 'online',
    name: 'Online Payment',
    description: 'UPI, Cards, Net Banking (Coming Soon)',
    icon: 'CreditCard',
    enabled: false,
  },
];
