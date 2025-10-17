import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (product) => {
        const { items } = get()
        const existingItem = items.find(
          item => item.id === product.id && 
                  item.color === product.color && 
                  item.size === product.size
        )

        if (existingItem) {
          set(state => ({
            items: state.items.map(item =>
              item.id === product.id && 
              item.color === product.color && 
              item.size === product.size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }))
        } else {
          set(state => ({
            items: [...state.items, { ...product, quantity: 1 }]
          }))
        }
        get().updateTotals()
      },

      removeItem: (id) => {
        set(state => ({
          items: state.items.filter(item => item.id !== id)
        }))
        get().updateTotals()
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }
        set(state => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, quantity } : item
          )
        }))
        get().updateTotals()
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 })
      },

      updateTotals: () => {
        const { items } = get()
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        set({ total, itemCount })
      },

      isInCart: (productId, color = 'default', size = 'default') => {
        const { items } = get()
        return items.some(item => 
          item.id === productId && 
          item.color === color && 
          item.size === size
        )
      }
    }),
    {
      name: 'cart-storage',
    }
  )
)

export default useCartStore