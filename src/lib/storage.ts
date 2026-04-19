export type CartItem = {
  product: {
    id: number
    name: string
    category: string
    price: number
    originalPrice?: number
    description: string
    image: string
    badge?: string
    rating: number
    reviews: number
  }
  quantity: number
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('stepzone_cart', JSON.stringify(items))
}

export function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('stepzone_cart')
  if (!data) return []
  try {
    return JSON.parse(data) as CartItem[]
  } catch {
    return []
  }
}

export function clearCart(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('stepzone_cart')
}