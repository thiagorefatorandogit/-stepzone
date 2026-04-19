'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Product = {
  id: number
  name: string
  price: string
  emoji: string
}

type CartItem = Product & { quantity: number }

type CartContextType = {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (id: number) => void
  total: number
  count: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  // Carrega do localStorage ao iniciar
  useEffect(() => {
    const saved = localStorage.getItem('stepzone-cart')
    if (saved) setItems(JSON.parse(saved))
  }, [])

  // Salva no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('stepzone-cart', JSON.stringify(items))
  }, [items])

  const addItem = (product: Product) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === product.id)
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const count = items.reduce((acc, i) => acc + i.quantity, 0)
  const total = items.reduce((acc, i) => {
    const price = parseFloat(i.price.replace('R$ ', '').replace(',', '.'))
    return acc + price * i.quantity
  }, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}