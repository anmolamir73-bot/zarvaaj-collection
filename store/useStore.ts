import { create } from 'zustand'

interface CartItem {
  id: number
  name: string
  price: number
  oldPrice?: number
  image: string
  category: string
  type: 'stitched' | 'unstitched'
  qty: number
}

interface Store {
  isDark: boolean
  toggleTheme: () => void
  sideOpen: boolean
  openSide: () => void
  closeSide: () => void
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
  cartCount: () => number
}

export const useStore = create<Store>((set, get) => ({
  isDark: true,
  toggleTheme: () => set((s) => ({ isDark: !s.isDark })),
  sideOpen: false,
  openSide:  () => set({ sideOpen: true }),
  closeSide: () => set({ sideOpen: false }),
  cart: [],
  addToCart: (item) => set((s) => {
    const exists = s.cart.find((c) => c.id === item.id)
    if (exists) return { cart: s.cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c) }
    return { cart: [...s.cart, { ...item, qty: 1 }] }
  }),
  removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),
  clearCart: () => set({ cart: [] }),
  cartCount: () => get().cart.reduce((a, c) => a + c.qty, 0),
}))