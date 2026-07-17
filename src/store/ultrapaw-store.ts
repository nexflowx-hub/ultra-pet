import { create } from 'zustand'

export type Region = 'PT' | 'BR'

export type CategoryFilter = 'all' | 'pet-tech' | 'design-gear' | 'eco-nutrition' | 'pc-tech' | 'gift-cards'
export type ServiceFilter = 'all' | 'dog-walker' | 'hotel' | 'vet' | 'trainer' | 'grooming'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
  category: string
}

export type LegalPageId = 'privacy' | 'terms' | 'cookies' | 'shipping' | 'returns' | 'payment-methods'

export type PaymentMethodType = 'mb_way' | 'multibanco' | 'card' | 'pix'

interface UltraPawState {
  // Region & Currency
  region: Region
  setRegion: (region: Region) => void
  currency: string
  currencySymbol: string

  // Category Filters
  categoryFilter: CategoryFilter
  setCategoryFilter: (filter: CategoryFilter) => void

  // Service Filters
  serviceFilter: ServiceFilter
  setServiceFilter: (filter: ServiceFilter) => void

  // Cart
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  cartTotal: () => number
  cartCount: () => number

  // Mobile Menu
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void

  // Legal Pages Modal
  legalPageOpen: LegalPageId | null
  setLegalPageOpen: (page: LegalPageId | null) => void

  // Cart Drawer
  cartDrawerOpen: boolean
  setCartDrawerOpen: (open: boolean) => void

  // Checkout Modal
  checkoutOpen: boolean
  setCheckoutOpen: (open: boolean) => void
}

const regionConfig = {
  PT: { currency: 'EUR', symbol: '€' },
  BR: { currency: 'BRL', symbol: 'R$' },
}

export const useUltraPawStore = create<UltraPawState>((set, get) => ({
  // Region
  region: 'PT',
  setRegion: (region) => set({
    region,
    currency: regionConfig[region].currency,
    currencySymbol: regionConfig[region].symbol,
  }),
  currency: 'EUR',
  currencySymbol: '€',

  // Category Filters
  categoryFilter: 'all',
  setCategoryFilter: (filter) => set({ categoryFilter: filter }),

  // Service Filters
  serviceFilter: 'all',
  setServiceFilter: (filter) => set({ serviceFilter: filter }),

  // Cart
  cart: [],
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((i) => i.id === item.id)
      if (existing) {
        return {
          cart: state.cart.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { cart: [...state.cart, { ...item, quantity: 1 }] }
    }),
  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })),
  cartTotal: () => {
    const state = get()
    return state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  },
  cartCount: () => {
    const state = get()
    return state.cart.reduce((acc, item) => acc + item.quantity, 0)
  },

  // Mobile Menu
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  // Legal Pages Modal
  legalPageOpen: null,
  setLegalPageOpen: (page) => set({ legalPageOpen: page }),

  // Cart Drawer
  cartDrawerOpen: false,
  setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),

  // Checkout Modal
  checkoutOpen: false,
  setCheckoutOpen: (open) => set({ checkoutOpen: open }),
}))