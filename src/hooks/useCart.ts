'use client'

import { useState, useEffect, useCallback } from 'react'
import { Product } from '@/data/products'
import { saveCart, loadCart, clearCart } from '@/lib/storage'

export type CartItem = {
  product: Product
  quantity: number
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = loadCart()
    setItems(saved)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      saveCart(items)
    }
  }, [items, loaded])

  const addItem = useCallback((product: Product) => {
    setItems(prev => {
      const exists = prev.find(i => i.product.id === product.id)
      if (exists) {
        return prev.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }, [])

  const removeItem = useCallback((productId: number) => {
    setItems(prev => prev.filter(i => i.product.id !== productId))
  }, [])

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(i => i.product.id !== productId))
      return
    }
    setItems(prev =>
      prev.map(i =>
        i.product.id === productId ? { ...i, quantity } : i
      )
    )
  }, [])

  const clearItems = useCallback(() => {
    setItems([])
    clearCart()
  }, [])

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0)
  const subtotal = items.reduce((acc, i) => acc + i.product.price * i.quantity, 0)

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearItems,
    totalItems,
    subtotal,
  }
}