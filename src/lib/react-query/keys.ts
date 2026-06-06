// ===========================================
// React Query Key Factory
// ===========================================
// Centralized query keys for cache management

export const queryKeys = {
  // Products
  products: {
    all: ['products'] as const,
    lists: () => [...queryKeys.products.all, 'list'] as const,
    list: (filters: Record<string, unknown>) =>
      [...queryKeys.products.lists(), filters] as const,
    details: () => [...queryKeys.products.all, 'detail'] as const,
    detail: (slug: string) => [...queryKeys.products.details(), slug] as const,
    search: (query: string) =>
      [...queryKeys.products.all, 'search', query] as const,
    featured: () => [...queryKeys.products.all, 'featured'] as const,
    bestsellers: () => [...queryKeys.products.all, 'bestsellers'] as const,
    recommendations: (productId: string) =>
      [...queryKeys.products.all, 'recommendations', productId] as const,
    recentlyViewed: () =>
      [...queryKeys.products.all, 'recently-viewed'] as const,
  },

  // Categories
  categories: {
    all: ['categories'] as const,
    lists: () => [...queryKeys.categories.all, 'list'] as const,
    detail: (slug: string) =>
      [...queryKeys.categories.all, 'detail', slug] as const,
    withSubcategories: () =>
      [...queryKeys.categories.all, 'with-subcategories'] as const,
  },

  // Cart
  cart: {
    all: ['cart'] as const,
    detail: () => [...queryKeys.cart.all, 'detail'] as const,
    count: () => [...queryKeys.cart.all, 'count'] as const,
  },

  // Wishlist
  wishlist: {
    all: ['wishlist'] as const,
    list: () => [...queryKeys.wishlist.all, 'list'] as const,
  },

  // Orders
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (filters: Record<string, unknown>) =>
      [...queryKeys.orders.lists(), filters] as const,
    detail: (id: string) => [...queryKeys.orders.all, 'detail', id] as const,
  },

  // User
  user: {
    all: ['user'] as const,
    profile: () => [...queryKeys.user.all, 'profile'] as const,
    addresses: () => [...queryKeys.user.all, 'addresses'] as const,
    notifications: () => [...queryKeys.user.all, 'notifications'] as const,
    wallet: () => [...queryKeys.user.all, 'wallet'] as const,
  },

  // Banners
  banners: {
    all: ['banners'] as const,
    byPosition: (position: string) =>
      [...queryKeys.banners.all, position] as const,
  },

  // Offers
  offers: {
    all: ['offers'] as const,
    active: () => [...queryKeys.offers.all, 'active'] as const,
  },

  // Coupons
  coupons: {
    all: ['coupons'] as const,
    validate: (code: string) =>
      [...queryKeys.coupons.all, 'validate', code] as const,
  },

  // Reviews
  reviews: {
    all: ['reviews'] as const,
    byProduct: (productId: string) =>
      [...queryKeys.reviews.all, 'product', productId] as const,
  },

  // Delivery Slots
  deliverySlots: {
    all: ['delivery-slots'] as const,
    available: (date: string) =>
      [...queryKeys.deliverySlots.all, 'available', date] as const,
  },

  // Admin
  admin: {
    stats: () => ['admin', 'stats'] as const,
    customers: () => ['admin', 'customers'] as const,
    inventory: () => ['admin', 'inventory'] as const,
    reports: (params: Record<string, unknown>) =>
      ['admin', 'reports', params] as const,
  },
};
