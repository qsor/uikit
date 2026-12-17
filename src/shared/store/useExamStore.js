import { create } from 'zustand';

const initialLocale = localStorage.getItem('locale') || 'ru';

export const useExamStore = create((set) => ({
  locale: initialLocale,
  place: null,
  mapStatus: 'idle',
  error: '',
  cart: [],

  setLocale: (locale) => {
    localStorage.setItem('locale', locale);
    set({ locale });
  },

  setLoading: () => {
    set({ mapStatus: 'loading', error: '' });
  },

  setPlace: (place) => {
    set({ place, mapStatus: 'success', error: '' });
  },

  setError: (error) => {
    set({ mapStatus: 'error', error, place: null });
  },

  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.some((item) => item.id === product.id);
      return {
        cart: exists
          ? state.cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          : [...state.cart, { ...product, quantity: 1 }],
      };
    }),

  changeQuantity: (id, delta) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0),
    })),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  clearCart: () => set({ cart: [] }),
}));
