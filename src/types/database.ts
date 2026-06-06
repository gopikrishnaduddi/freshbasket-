// ===========================================
// FreshBasket Database Types
// ===========================================

export type UserRole = 'customer' | 'admin';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export type PaymentMethod = 'cod' | 'online' | 'wallet';

export type ProductStatus = 'active' | 'inactive' | 'out_of_stock';

export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type CouponType = 'percentage' | 'fixed';

export type DiscountType = 'percentage' | 'fixed';

export type BannerPosition = 'hero' | 'sidebar' | 'popup' | 'strip';

export type NotificationType = 'order' | 'promo' | 'system' | 'delivery';

export type OfferApplicableTo = 'all' | 'category' | 'product' | 'user';

// ----- Database Row Types -----

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  loyalty_points: number;
  wallet_balance: number;
  referral_code: string | null;
  referred_by: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserAddress {
  id: string;
  user_id: string;
  label: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  landmark: string | null;
  lat: number | null;
  lng: number | null;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon_name: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Subcategory {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  category_id: string;
  subcategory_id: string | null;
  price: number;
  sale_price: number | null;
  unit: string;
  weight: string | null;
  sku: string | null;
  barcode: string | null;
  is_organic: boolean;
  is_bestseller: boolean;
  is_featured: boolean;
  rating_avg: number;
  rating_count: number;
  status: ProductStatus;
  meta_title: string | null;
  meta_description: string | null;
  tags: string[] | null;
  created_at: string;
  updated_at: string;
  // Relations
  category?: Category;
  subcategory?: Subcategory;
  images?: ProductImage[];
  inventory?: Inventory;
  reviews?: Review[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface Inventory {
  id: string;
  product_id: string;
  stock_quantity: number;
  low_stock_threshold: number;
  status: InventoryStatus;
  updated_at: string;
}

export interface Cart {
  id: string;
  user_id: string;
  status: 'active' | 'merged' | 'abandoned' | 'converted';
  created_at: string;
  updated_at: string;
  items?: CartItem[];
}

export interface CartItem {
  id: string;
  cart_id: string;
  product_id: string;
  quantity: number;
  price_at_add: number;
  created_at: string;
  updated_at: string;
  product?: Product;
}

export interface Wishlist {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
  product?: Product;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  address_id: string | null;
  status: OrderStatus;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  subtotal: number;
  discount: number;
  delivery_charge: number;
  tax: number;
  total: number;
  coupon_id: string | null;
  delivery_slot_id: string | null;
  delivery_address: Record<string, unknown> | null;
  notes: string | null;
  cancelled_reason: string | null;
  delivered_at: string | null;
  created_at: string;
  updated_at: string;
  // Relations
  items?: OrderItem[];
  user?: User;
  address?: UserAddress;
  coupon?: Coupon;
  payment?: Payment;
  delivery_slot?: DeliverySlot;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_image: string | null;
  quantity: number;
  price: number;
  total: number;
  created_at: string;
  product?: Product;
}

export interface Coupon {
  id: string;
  code: string;
  description: string | null;
  type: CouponType;
  value: number;
  min_order: number;
  max_discount: number | null;
  usage_limit: number | null;
  used_count: number;
  starts_at: string;
  expires_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  order_id: string;
  method: PaymentMethod;
  amount: number;
  status: PaymentStatus;
  gateway_order_id: string | null;
  gateway_payment_id: string | null;
  gateway_signature: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: NotificationType;
  is_read: boolean;
  action_url: string | null;
  created_at: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  mobile_image_url: string | null;
  link_url: string | null;
  position: BannerPosition;
  sort_order: number;
  is_active: boolean;
  starts_at: string | null;
  ends_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  discount_type: DiscountType;
  discount_value: number;
  applicable_to: OfferApplicableTo;
  applicable_id: string | null;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DeliverySlot {
  id: string;
  date: string;
  start_time: string;
  end_time: string;
  max_orders: number;
  current_orders: number;
  is_available: boolean;
  created_at: string;
}

// ----- API Response Types -----

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}
