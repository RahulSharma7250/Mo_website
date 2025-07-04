import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
  rating: number
  reviews: number
  description?: string
  features?: string[]
  specifications?: Record<string, string>
  colors?: Array<{ name: string; value: string }>
  stock?: number
}

export interface CartItem extends Product {
  quantity: number
  selectedColor?: string
}

export interface WishlistItem extends Product {}

interface StoreState {
  // Cart
  cartItems: CartItem[]
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void
  removeFromCart: (productId: number) => void
  updateCartQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartItemsCount: () => number

  // Wishlist
  wishlistItems: WishlistItem[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: number) => void
  isInWishlist: (productId: number) => boolean

  // UI State
  isCartOpen: boolean
  setCartOpen: (open: boolean) => void
  isWishlistOpen: boolean
  setWishlistOpen: (open: boolean) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Cart state
      cartItems: [],
      addToCart: (product, quantity = 1, selectedColor) => {
        const existingItem = get().cartItems.find(
          (item) => item.id === product.id && item.selectedColor === selectedColor,
        )

        if (existingItem) {
          set((state) => ({
            cartItems: state.cartItems.map((item) =>
              item.id === product.id && item.selectedColor === selectedColor
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
          }))
        } else {
          set((state) => ({
            cartItems: [...state.cartItems, { ...product, quantity, selectedColor }],
          }))
        }
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== productId),
        }))
      },
      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
          return
        }

        set((state) => ({
          cartItems: state.cartItems.map((item) => (item.id === productId ? { ...item, quantity } : item)),
        }))
      },
      clearCart: () => set({ cartItems: [] }),
      getCartTotal: () => {
        return get().cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
      },
      getCartItemsCount: () => {
        return get().cartItems.reduce((total, item) => total + item.quantity, 0)
      },

      // Wishlist state
      wishlistItems: [],
      addToWishlist: (product) => {
        const isAlreadyInWishlist = get().wishlistItems.some((item) => item.id === product.id)
        if (!isAlreadyInWishlist) {
          set((state) => ({
            wishlistItems: [...state.wishlistItems, product],
          }))
        }
      },
      removeFromWishlist: (productId) => {
        set((state) => ({
          wishlistItems: state.wishlistItems.filter((item) => item.id !== productId),
        }))
      },
      isInWishlist: (productId) => {
        return get().wishlistItems.some((item) => item.id === productId)
      },

      // UI state
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isWishlistOpen: false,
      setWishlistOpen: (open) => set({ isWishlistOpen: open }),
    }),
    {
      name: "futureshop-store",
      partialize: (state) => ({
        cartItems: state.cartItems,
        wishlistItems: state.wishlistItems,
      }),
    },
  ),
)
