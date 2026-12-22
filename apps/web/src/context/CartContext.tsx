'use client'

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import type { Product, ProductVariant } from '@/types/database'

export interface CartItem {
  productId: string
  variantId?: string
  quantity: number
  product: Product
  variant?: ProductVariant
}

type CartState = {
  items: CartItem[]
  isOpen: boolean
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; variant?: ProductVariant; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; variantId?: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; variantId?: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_CART' }
  | { type: 'CLOSE_CART' }
  | { type: 'HYDRATE'; payload: CartItem[] }

const initialState: CartState = {
  items: [],
  isOpen: false,
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, variant, quantity } = action.payload
      const variantId = variant?.id
      const existingIndex = state.items.findIndex(
        item => item.productId === product.id && item.variantId === variantId
      )

      if (existingIndex >= 0) {
        const newItems = [...state.items]
        newItems[existingIndex].quantity += quantity
        return { ...state, items: newItems, isOpen: true }
      }

      return {
        ...state,
        items: [...state.items, { productId: product.id, variantId, quantity, product, variant }],
        isOpen: true,
      }
    }

    case 'REMOVE_ITEM': {
      const { productId, variantId } = action.payload
      return {
        ...state,
        items: state.items.filter(
          item => !(item.productId === productId && item.variantId === variantId)
        ),
      }
    }

    case 'UPDATE_QUANTITY': {
      const { productId, variantId, quantity } = action.payload
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            item => !(item.productId === productId && item.variantId === variantId)
          ),
        }
      }
      return {
        ...state,
        items: state.items.map(item =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity }
            : item
        ),
      }
    }

    case 'CLEAR_CART':
      return { ...state, items: [] }

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen }

    case 'OPEN_CART':
      return { ...state, isOpen: true }

    case 'CLOSE_CART':
      return { ...state, isOpen: false }

    case 'HYDRATE':
      return { ...state, items: action.payload }

    default:
      return state
  }
}

const CartContext = createContext<{
  state: CartState
  addItem: (product: Product, variant?: ProductVariant, quantity?: number) => void
  removeItem: (productId: string, variantId?: string) => void
  updateQuantity: (productId: string, variantId?: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  subtotal: number
  itemCount: number
} | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    const saved = localStorage.getItem('shiro-cart')
    if (saved) {
      try {
        dispatch({ type: 'HYDRATE', payload: JSON.parse(saved) })
      } catch {
        localStorage.removeItem('shiro-cart')
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('shiro-cart', JSON.stringify(state.items))
  }, [state.items])

  const subtotal = state.items.reduce(
    (sum, item) => sum + (item.variant?.price_override ?? item.product.base_price) * item.quantity,
    0
  )

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        state,
        addItem: (product: Product, variant?: ProductVariant, quantity = 1) =>
          dispatch({ type: 'ADD_ITEM', payload: { product, variant, quantity } }),
        removeItem: (productId: string, variantId?: string) =>
          dispatch({ type: 'REMOVE_ITEM', payload: { productId, variantId } }),
        updateQuantity: (productId: string, variantId?: string, quantity: number) =>
          dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, variantId, quantity } }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
        toggleCart: () => dispatch({ type: 'TOGGLE_CART' }),
        openCart: () => dispatch({ type: 'OPEN_CART' }),
        closeCart: () => dispatch({ type: 'CLOSE_CART' }),
        subtotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}