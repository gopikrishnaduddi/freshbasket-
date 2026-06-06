import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface RecentlyViewedState {
  productIds: string[];
  addProduct: (productId: string) => void;
  clearAll: () => void;
}

const MAX_RECENTLY_VIEWED = 20;

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      productIds: [],

      addProduct: (productId) => {
        const current = get().productIds.filter((id) => id !== productId);
        set({
          productIds: [productId, ...current].slice(0, MAX_RECENTLY_VIEWED),
        });
      },

      clearAll: () => set({ productIds: [] }),
    }),
    {
      name: 'freshbasket-recently-viewed',
    }
  )
);
